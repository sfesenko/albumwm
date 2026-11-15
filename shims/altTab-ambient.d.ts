/* @girs/gnome-shell types altTab.js but omits WindowIcon.
 * https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/50.1/js/ui/altTab.js#L1002 */

import type Clutter from '@girs/clutter-51';
import type Meta from '@girs/meta-51';
import type Shell from '@girs/shell-51';
import type St from '@girs/st-51';

declare module 'resource:///org/gnome/shell/ui/altTab.js' {
    export class WindowIcon {
        _init(window: Meta.Window, mode: number): void;
        window: Meta.Window;
        app: Shell.App;
        _icon: St.Widget;
        _createAppIcon(app: Shell.App, size: number): Clutter.Actor;
    }
}
