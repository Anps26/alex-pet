// Desktop icons on Windows, through IFolderView (Windows PowerShell with a small C# helper). Only reads and sets positions.
// NOT TESTED on a real Windows machine yet, so it is switched off. Test on Windows first, then set TESTED to true.
const { execFile } = require('child_process')
const TESTED = false

const HELPER = `
$ErrorActionPreference = 'Stop'
# Say why, instead of failing silently.
trap { Write-Output ('error' + [char]9 + $_.Exception.GetBaseException().Message); exit 0 }
Add-Type -TypeDefinition @'
using System; using System.Runtime.InteropServices; using System.Text;
public static class AlexIcons {
  [StructLayout(LayoutKind.Sequential)] public struct POINT { public int x, y; }
  [ComImport, Guid("6d5140c1-7436-11ce-8034-00aa006009fa"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IServiceProvider { void QueryService(ref Guid service, ref Guid riid, [MarshalAs(UnmanagedType.IUnknown)] out object found); }
  [ComImport, Guid("000214E2-0000-0000-C000-000000000046"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IShellBrowser { void a(); void b(); void c(); void d(); void e(); void f(); void g(); void h(); void i(); void j(); void k(); void l();
    void QueryActiveShellView([MarshalAs(UnmanagedType.IUnknown)] out object view); }
  [ComImport, Guid("cde725b0-ccc9-4519-917e-325d72fab4ce"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IFolderView {
    void GetCurrentViewMode(out uint mode); void SetCurrentViewMode(uint mode);
    void GetFolder(ref Guid riid, [MarshalAs(UnmanagedType.IUnknown)] out object folder);
    void Item(int index, out IntPtr pidl); void ItemCount(uint flags, out int count);
    void Items(uint flags, ref Guid riid, [MarshalAs(UnmanagedType.IUnknown)] out object items);
    void GetSelectionMarkedItem(out int item); void GetFocusedItem(out int item);
    void GetItemPosition(IntPtr pidl, out POINT point); void GetSpacing(out POINT point); void GetDefaultSpacing(out POINT point);
    [PreserveSig] int GetAutoArrange(); void SelectItem(int item, uint flags);
    void SelectAndPositionItems(uint count, [MarshalAs(UnmanagedType.LPArray)] IntPtr[] pidls, [MarshalAs(UnmanagedType.LPArray)] POINT[] points, uint flags);
  }
  [ComImport, Guid("000214E6-0000-0000-C000-000000000046"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IShellFolder { void a(); void b(); void c(); void d(); void e(); void f(); void g(); void h(); void GetDisplayNameOf(IntPtr pidl, uint flags, IntPtr name); }
  [DllImport("shlwapi.dll", CharSet = CharSet.Unicode)] static extern int StrRetToBuf(IntPtr str, IntPtr pidl, StringBuilder buffer, uint size);
  static IFolderView View() {
    dynamic windows = Activator.CreateInstance(Type.GetTypeFromProgID("Shell.Application")).GetType().InvokeMember("Windows", System.Reflection.BindingFlags.InvokeMethod, null, Activator.CreateInstance(Type.GetTypeFromProgID("Shell.Application")), null);
    int handle; object desktop = windows.FindWindowSW(0, null, 8, out handle, 1);
    Guid top = new Guid("4C96BE40-915C-11CF-99D3-00AA004AE837"), browser = typeof(IShellBrowser).GUID; object found, view;
    ((IServiceProvider)desktop).QueryService(ref top, ref browser, out found);
    ((IShellBrowser)found).QueryActiveShellView(out view);
    return (IFolderView)view;
  }
  static string Name(IShellFolder folder, IntPtr pidl) {
    IntPtr raw = Marshal.AllocCoTaskMem(280); var text = new StringBuilder(260);
    try { folder.GetDisplayNameOf(pidl, 0, raw); StrRetToBuf(raw, pidl, text, 260); return text.ToString(); } finally { Marshal.FreeCoTaskMem(raw); }
  }
  public static void Run(string name, int x, int y) {
    Console.OutputEncoding = Encoding.UTF8;
    IFolderView view = View(); if (view.GetAutoArrange() == 0) { Console.WriteLine("arranged"); return; }
    Guid id = typeof(IShellFolder).GUID; object raw; view.GetFolder(ref id, out raw); var folder = (IShellFolder)raw; int count; view.ItemCount(2, out count);
    if (name == null) { POINT cell; view.GetSpacing(out cell); Console.WriteLine("cell\\t" + cell.x + "\\t" + cell.y); }
    for (int i = 0; i < count; i++) {
      IntPtr pidl; view.Item(i, out pidl);
      try {
        string n = Name(folder, pidl); POINT p; view.GetItemPosition(pidl, out p);
        if (name == null) Console.WriteLine(p.x + "\\t" + p.y + "\\t" + n);
        else if (n == name) { p.x = x; p.y = y; view.SelectAndPositionItems(1, new[] { pidl }, new[] { p }, 0x80); return; }
      } finally { Marshal.FreeCoTaskMem(pidl); }
    }
    if (name != null) throw new Exception("not found");
  }
}
'@ -ReferencedAssemblies Microsoft.CSharp, System.Core
if ($env:ALEX_ICON) { [AlexIcons]::Run($env:ALEX_ICON, [int]$env:ALEX_X, [int]$env:ALEX_Y) } else { [AlexIcons]::Run($null, 0, 0) }`

function powershell(env = {}) {
  const encoded = Buffer.from(HELPER, 'utf16le').toString('base64')
  return new Promise((done, fail) => execFile('powershell.exe', ['-NoProfile', '-STA', '-EncodedCommand', encoded], { timeout: 60_000, windowsHide: true, env: { ...process.env, ...env } }, (e, out) => (e ? fail(e) : done(String(out)))))
}
// Windows keeps icons on a grid: a small nudge snaps back, so he moves one whole cell. `cell` is its size, filled by list().
function read(out) {
  const rows = out.split(/\r?\n/).map(l => l.split('\t'))
  const failed = rows.find(r => r[0] === 'error')
  if (failed) return { error: failed.slice(1).join(' ') }
  if (out.trim() === 'arranged') return { blocked: 'arranged' }
  const size = rows.find(r => r[0] === 'cell')
  return { cell: size ? { x: Number(size[1]), y: Number(size[2]) } : null, list: rows.filter(r => r.length === 3 && r[0] !== 'cell').map(([x, y, name]) => ({ name, x: Number(x), y: Number(y) })) }
}
const windowsIcons = () => (!TESTED ? null : {
  grid: null,
  cell() { return this.grid },
  async list() {
    let out
    try { out = await powershell() } catch (e) { return { error: `powershell ${e.code ?? e.signal ?? 'failed'}` } }
    const found = read(out)
    if (!found.list) return found
    this.grid = found.cell
    return found.list
  },
  async move(name, x, y) {
    await powershell({ ALEX_ICON: name, ALEX_X: String(Math.round(x)), ALEX_Y: String(Math.round(y)) })
    return true
  },
  // Each call starts PowerShell again (seconds), and small steps would snap back to the grid: the icon jumps once, when he lets go.
  async hold(name) {
    const find = async () => (await this.list()).find?.(i => i.name === name)
    const at = await find()
    let last = null
    return at && { at, to: async (x, y) => { last = { x, y } }, letGo: async () => { if (last) await this.move(name, last.x, last.y); return find() } }
  },
})

module.exports = { windowsIcons, read }
