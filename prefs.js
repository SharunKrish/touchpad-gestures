import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import Gtk from 'gi://Gtk';
import { ExtensionPreferences } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';
import { resolveAdjustmentAction } from './src/actions.js';

const _ = str => str;

export default class TouchpadGesturesPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        const actionLabels = [
            _('Disabled'),
            _('Overview'),
            _('App Grid'),
            _('Next Workspace'),
            _('Previous Workspace'),
            _('Switch Windows'),
            _('Close Window'),
            _('Maximize Window'),
            _('Minimize Window'),
            _('Tile Left'),
            _('Tile Right'),
            _('Show Desktop'),
            _('Notification Center'),
            _('Quick Settings'),
            _('Full Screenshot'),
            _('Screenshot Tool'),
            _('Volume Up'),
            _('Volume Down'),
            null, // Saved legacy action
            _('Brightness Up'),
            _('Brightness Down'),
            null, // Saved legacy action
            _('Next Tab'),
            _('Previous Tab'),
            _('New Tab'),
            _('Close Tab'),
            _('Launch App'),
        ];
        const actions = actionLabels.flatMap((label, action) => label === null ? [] : [action]);
        const actionModel = Gtk.StringList.new(actions.map(action => actionLabels[action]));

        // =============================================================
        // Page 1: 3-Finger Gestures
        // =============================================================
        const page3fg = new Adw.PreferencesPage({
            title: _('3 Fingers'),
            icon_name: 'input-touchpad-symbolic',
        });
        window.add(page3fg);

        const group3fgSwipes = new Adw.PreferencesGroup({
            title: _('Swipes'),
        });
        page3fg.add(group3fgSwipes);

        group3fgSwipes.add(this._createComboRow(
            actions,
            _('Swipe Up'),
            actionModel,
            settings,
            'swipe-3fg-up'
        ));

        group3fgSwipes.add(this._createComboRow(
            actions,
            _('Swipe Down'),
            actionModel,
            settings,
            'swipe-3fg-down'
        ));

        group3fgSwipes.add(this._createComboRow(
            actions,
            _('Swipe Left'),
            actionModel,
            settings,
            'swipe-3fg-left'
        ));

        group3fgSwipes.add(this._createComboRow(
            actions,
            _('Swipe Right'),
            actionModel,
            settings,
            'swipe-3fg-right'
        ));

        const group3fgPinch = new Adw.PreferencesGroup({
            title: _('Pinch'),
        });
        page3fg.add(group3fgPinch);

        group3fgPinch.add(this._createComboRow(
            actions,
            _('Pinch In'),
            actionModel,
            settings,
            'pinch-3fg-in'
        ));

        group3fgPinch.add(this._createComboRow(
            actions,
            _('Pinch Out'),
            actionModel,
            settings,
            'pinch-3fg-out'
        ));

        // =============================================================
        // Page 2: 4-Finger Gestures
        // =============================================================
        const page4fg = new Adw.PreferencesPage({
            title: _('4 Fingers'),
            icon_name: 'input-touchpad-symbolic',
        });
        window.add(page4fg);

        const group4fgSwipes = new Adw.PreferencesGroup({
            title: _('Swipes'),
        });
        page4fg.add(group4fgSwipes);

        group4fgSwipes.add(this._createComboRow(
            actions,
            _('Swipe Up'),
            actionModel,
            settings,
            'swipe-4fg-up'
        ));

        group4fgSwipes.add(this._createComboRow(
            actions,
            _('Swipe Down'),
            actionModel,
            settings,
            'swipe-4fg-down'
        ));

        group4fgSwipes.add(this._createComboRow(
            actions,
            _('Swipe Left'),
            actionModel,
            settings,
            'swipe-4fg-left'
        ));

        group4fgSwipes.add(this._createComboRow(
            actions,
            _('Swipe Right'),
            actionModel,
            settings,
            'swipe-4fg-right'
        ));

        const group4fgPinch = new Adw.PreferencesGroup({
            title: _('Pinch'),
        });
        page4fg.add(group4fgPinch);

        group4fgPinch.add(this._createComboRow(
            actions,
            _('Pinch In'),
            actionModel,
            settings,
            'pinch-4fg-in'
        ));

        group4fgPinch.add(this._createComboRow(
            actions,
            _('Pinch Out'),
            actionModel,
            settings,
            'pinch-4fg-out'
        ));

        // =============================================================
        // Page 3: 2-Finger Gestures
        // =============================================================
        const page2fg = new Adw.PreferencesPage({
            title: _('2 Fingers'),
            icon_name: 'view-fullscreen-symbolic',
        });
        window.add(page2fg);

        const group2fg = new Adw.PreferencesGroup({
            title: _('Pinch'),
            description: _('Leave both pinches disabled to keep browser zoom.'),
        });
        page2fg.add(group2fg);

        group2fg.add(this._createComboRow(
            actions,
            _('Pinch In'),
            actionModel,
            settings,
            'pinch-2fg-in'
        ));

        group2fg.add(this._createComboRow(
            actions,
            _('Pinch Out'),
            actionModel,
            settings,
            'pinch-2fg-out'
        ));

        // =============================================================
        // Page 4: Behavior & Tuning
        // =============================================================
        const pageTuning = new Adw.PreferencesPage({
            title: _('Tuning'),
            icon_name: 'preferences-other-symbolic',
        });
        window.add(pageTuning);

        const groupSens = new Adw.PreferencesGroup({
            title: _('Sensitivity and Speed'),
        });
        pageTuning.add(groupSens);

        const swipeSensRow = new Adw.SpinRow({
            title: _('Swipe Sensitivity'),
            subtitle: _('Higher values trigger with a shorter swipe'),
            adjustment: new Gtk.Adjustment({
                lower: 0.5,
                upper: 3.0,
                step_increment: 0.1,
                page_increment: 0.5,
                value: settings.get_double('swipe-sensitivity'),
            }),
            digits: 1,
        });
        groupSens.add(swipeSensRow);
        settings.bind('swipe-sensitivity', swipeSensRow, 'value', Gio.SettingsBindFlags.DEFAULT);

        const pinchSensRow = new Adw.SpinRow({
            title: _('Pinch Sensitivity'),
            subtitle: _('Higher values trigger with a smaller pinch'),
            adjustment: new Gtk.Adjustment({
                lower: 0.5,
                upper: 3.0,
                step_increment: 0.1,
                page_increment: 0.5,
                value: settings.get_double('pinch-sensitivity'),
            }),
            digits: 1,
        });
        groupSens.add(pinchSensRow);
        settings.bind('pinch-sensitivity', pinchSensRow, 'value', Gio.SettingsBindFlags.DEFAULT);

        const volSpeedRow = new Adw.SpinRow({
            title: _('Volume Swipe Speed'),
            subtitle: _('Volume change per swipe distance'),
            adjustment: new Gtk.Adjustment({
                lower: 0.2,
                upper: 4.0,
                step_increment: 0.1,
                page_increment: 0.5,
                value: settings.get_double('volume-speed'),
            }),
            digits: 1,
        });
        groupSens.add(volSpeedRow);
        settings.bind('volume-speed', volSpeedRow, 'value', Gio.SettingsBindFlags.DEFAULT);

        const brightSpeedRow = new Adw.SpinRow({
            title: _('Brightness Swipe Speed'),
            subtitle: _('Brightness change per swipe distance'),
            adjustment: new Gtk.Adjustment({
                lower: 0.2,
                upper: 4.0,
                step_increment: 0.1,
                page_increment: 0.5,
                value: settings.get_double('brightness-speed'),
            }),
            digits: 1,
        });
        groupSens.add(brightSpeedRow);
        settings.bind('brightness-speed', brightSpeedRow, 'value', Gio.SettingsBindFlags.DEFAULT);

        const groupBehavior = new Adw.PreferencesGroup({
            title: _('Behavior'),
        });
        pageTuning.add(groupBehavior);

        const cyclicWsRow = new Adw.SwitchRow({
            title: _('Wrap Workspaces'),
            subtitle: _('Cycle between the first and last workspaces'),
        });
        groupBehavior.add(cyclicWsRow);
        settings.bind('cyclic-workspaces', cyclicWsRow, 'active', Gio.SettingsBindFlags.DEFAULT);

        const invertWsRow = new Adw.SwitchRow({
            title: _('Invert Workspace Swipe'),
            subtitle: _('Reverse left and right workspace swipe directions'),
        });
        groupBehavior.add(invertWsRow);
        settings.bind('invert-workspace-swipe', invertWsRow, 'active', Gio.SettingsBindFlags.DEFAULT);

        const disableFullscreenRow = new Adw.SwitchRow({
            title: _('Disable in Fullscreen'),
            subtitle: _('Ignore custom gestures on fullscreen windows'),
        });
        groupBehavior.add(disableFullscreenRow);
        settings.bind('disable-in-fullscreen', disableFullscreenRow, 'active', Gio.SettingsBindFlags.DEFAULT);

        const minimizeRow = new Adw.SwitchRow({
            title: _('Swipe Down to Minimize'),
            subtitle: _('When the window is restored'),
        });
        groupBehavior.add(minimizeRow);
        settings.bind('allow-minimize', minimizeRow, 'active', Gio.SettingsBindFlags.DEFAULT);

        const fullscreenRow = new Adw.SwitchRow({
            title: _('Swipe Up for Fullscreen'),
            subtitle: _('When the window is maximized'),
        });
        groupBehavior.add(fullscreenRow);
        settings.bind('allow-fullscreen', fullscreenRow, 'active', Gio.SettingsBindFlags.DEFAULT);

        const groupLauncher = new Adw.PreferencesGroup({
            title: _('App Launcher'),
            description: _('Used when a gesture is set to Launch App.'),
        });
        pageTuning.add(groupLauncher);
        groupLauncher.add(this._createAppLauncherRow(window, settings));

        pageTuning.add(this._createIgnoredAppsGroup(window, settings));

        const groupReset = new Adw.PreferencesGroup({
            title: _('Reset'),
        });
        pageTuning.add(groupReset);

        const resetRow = new Adw.ActionRow({
            title: _('Reset All Settings'),
            subtitle: _('Restore all gestures and tuning options to defaults'),
        });
        const resetBtn = new Gtk.Button({
            label: _('Reset…'),
            valign: Gtk.Align.CENTER,
            css_classes: ['destructive-action'],
        });
        resetBtn.connect('clicked', () => this._confirmResetAll(window, settings));
        resetRow.add_suffix(resetBtn);
        resetRow.activatable_widget = resetBtn;
        groupReset.add(resetRow);
    }

    _confirmResetAll(parent, settings) {
        const dialog = new Adw.AlertDialog({
            heading: _('Reset All Settings?'),
            body: _('All gesture assignments, tuning values, launcher selection, and ignored apps will return to their defaults.'),
        });
        dialog.add_response('cancel', _('Cancel'));
        dialog.add_response('reset', _('Reset'));
        dialog.set_response_appearance('reset', Adw.ResponseAppearance.DESTRUCTIVE);
        dialog.set_default_response('cancel');
        dialog.set_close_response('cancel');
        dialog.connect('response', (_dlg, response) => {
            if (response === 'reset') {
                for (const key of settings.settings_schema.list_keys())
                    settings.reset(key);
            }
        });
        dialog.present(parent);
    }

    _createIgnoredAppsGroup(window, settings) {
        const group = new Adw.PreferencesGroup({
            title: _('Ignored Apps'),
            description: _('Custom gestures are disabled when these apps are focused.'),
        });

        const addBtn = new Gtk.Button({
            label: _('Add App…'),
            valign: Gtk.Align.CENTER,
        });
        addBtn.connect('clicked', () => {
            const current = settings.get_strv('ignored-apps');
            this._showAppPickerDialog(
                window,
                _('Ignore Application'),
                appId => {
                    const list = settings.get_strv('ignored-apps');
                    if (!list.includes(appId))
                        settings.set_strv('ignored-apps', [...list, appId]);
                },
                new Set(current)
            );
        });
        group.set_header_suffix(addBtn);

        let rows = [];
        const syncRows = () => {
            for (const oldRow of rows)
                group.remove(oldRow);
            rows = [];

            const appIds = settings.get_strv('ignored-apps');
            if (appIds.length === 0) {
                const emptyRow = new Adw.ActionRow({
                    title: _('No ignored applications'),
                    sensitive: false,
                });
                group.add(emptyRow);
                rows.push(emptyRow);
                return;
            }

            for (const appId of appIds) {
                const appInfo = Gio.DesktopAppInfo.new(appId);
                const appRow = new Adw.ActionRow({
                    title: appInfo
                        ? GLib.markup_escape_text(appInfo.get_display_name() || appId, -1)
                        : GLib.markup_escape_text(`${appId} (not found)`, -1),
                });
                const icon = new Gtk.Image({
                    pixel_size: 24,
                    icon_name: 'application-x-executable-symbolic',
                });
                const gicon = appInfo?.get_icon();
                if (gicon)
                    icon.set_from_gicon(gicon);
                appRow.add_prefix(icon);

                const removeBtn = new Gtk.Button({
                    icon_name: 'user-trash-symbolic',
                    tooltip_text: _('Remove from ignored apps'),
                    valign: Gtk.Align.CENTER,
                    css_classes: ['flat'],
                });
                removeBtn.connect('clicked', () => {
                    const updated = settings.get_strv('ignored-apps').filter(id => id !== appId);
                    settings.set_strv('ignored-apps', updated);
                });
                appRow.add_suffix(removeBtn);
                group.add(appRow);
                rows.push(appRow);
            }
        };

        syncRows();
        const changedId = settings.connect('changed::ignored-apps', syncRows);
        group.connect('destroy', () => settings.disconnect(changedId));

        return group;
    }

    _createAppLauncherRow(window, settings) {
        const row = new Adw.ActionRow({
            title: _('Application'),
        });

        const icon = new Gtk.Image({
            pixel_size: 24,
            icon_name: 'application-x-executable-symbolic',
        });
        row.add_prefix(icon);

        const clearBtn = new Gtk.Button({
            icon_name: 'edit-clear-symbolic',
            tooltip_text: _('Clear selected application'),
            valign: Gtk.Align.CENTER,
            css_classes: ['flat'],
        });
        clearBtn.connect('clicked', () => settings.set_string('launch-app-id', ''));

        const chooseBtn = new Gtk.Button({
            label: _('Choose…'),
            valign: Gtk.Align.CENTER,
        });
        chooseBtn.connect('clicked', () => this._showAppPickerDialog(
            window,
            _('Choose Application'),
            appId => settings.set_string('launch-app-id', appId)
        ));

        row.add_suffix(clearBtn);
        row.add_suffix(chooseBtn);
        row.activatable_widget = chooseBtn;

        const syncAppRow = () => {
            const appId = settings.get_string('launch-app-id').trim();
            const appInfo = appId ? Gio.DesktopAppInfo.new(appId) : null;
            if (appInfo) {
                row.subtitle = GLib.markup_escape_text(appInfo.get_display_name() || appId, -1);
                const gicon = appInfo.get_icon();
                if (gicon)
                    icon.set_from_gicon(gicon);
                else
                    icon.set_from_icon_name('application-x-executable-symbolic');
                clearBtn.visible = true;
            } else {
                row.subtitle = appId
                    ? GLib.markup_escape_text(`${appId} (not found)`, -1)
                    : _('None selected');
                icon.set_from_icon_name('application-x-executable-symbolic');
                clearBtn.visible = Boolean(appId);
            }
        };

        syncAppRow();
        const changedId = settings.connect('changed::launch-app-id', syncAppRow);
        row.connect('destroy', () => settings.disconnect(changedId));

        return row;
    }

    _showAppPickerDialog(parent, title, onSelect, excludedIds = null) {
        const dialog = new Adw.Dialog({
            title,
            content_width: 420,
            content_height: 520,
        });

        const toolbarView = new Adw.ToolbarView();
        const header = new Adw.HeaderBar();
        toolbarView.add_top_bar(header);

        const contentBox = new Gtk.Box({
            orientation: Gtk.Orientation.VERTICAL,
            spacing: 12,
            margin_top: 12,
            margin_bottom: 12,
            margin_start: 12,
            margin_end: 12,
        });

        const searchEntry = new Gtk.SearchEntry({
            placeholder_text: _('Search applications…'),
            hexpand: true,
        });
        contentBox.append(searchEntry);

        const scrolled = new Gtk.ScrolledWindow({
            hscrollbar_policy: Gtk.PolicyType.NEVER,
            vexpand: true,
        });
        const listBox = new Gtk.ListBox({
            selection_mode: Gtk.SelectionMode.NONE,
            css_classes: ['boxed-list'],
        });
        scrolled.set_child(listBox);
        contentBox.append(scrolled);

        const apps = Gio.AppInfo.get_all()
            .filter(app => app.should_show() && app.get_id() && !excludedIds?.has(app.get_id()))
            .sort((a, b) => (a.get_display_name() || '').localeCompare(b.get_display_name() || ''));

        const entries = apps.map(app => {
            const name = app.get_display_name() || app.get_id();
            const desc = app.get_description() || '';
            const appId = app.get_id();
            const appRow = new Adw.ActionRow({
                title: GLib.markup_escape_text(name, -1),
                subtitle: GLib.markup_escape_text(desc, -1),
                subtitle_lines: 1,
                activatable: true,
            });
            const appIcon = new Gtk.Image({
                pixel_size: 24,
                icon_name: 'application-x-executable-symbolic',
            });
            const gicon = app.get_icon();
            if (gicon)
                appIcon.set_from_gicon(gicon);
            appRow.add_prefix(appIcon);
            appRow.connect('activated', () => {
                onSelect(appId);
                dialog.close();
            });
            listBox.append(appRow);
            return { row: appRow, haystack: `${name} ${desc} ${appId}`.toLowerCase() };
        });

        searchEntry.connect('search-changed', () => {
            const query = searchEntry.get_text().trim().toLowerCase();
            for (const entry of entries)
                entry.row.visible = !query || entry.haystack.includes(query);
        });

        toolbarView.set_content(contentBox);
        dialog.set_child(toolbarView);
        dialog.present(parent);
        searchEntry.grab_focus();
    }

    _createComboRow(actions, title, model, settings, key) {
        const increases = !key.startsWith('swipe-') || key.endsWith('-up') || key.endsWith('-right');
        const currentAction = resolveAdjustmentAction(settings.get_enum(key), increases);
        const row = new Adw.ComboRow({
            title,
            model,
            selected: actions.indexOf(currentAction),
        });

        row.connect('notify::selected', () => {
            const action = actions[row.selected];
            if (action !== undefined && action !== settings.get_enum(key))
                settings.set_enum(key, action);
        });

        const changedId = settings.connect(`changed::${key}`, () => {
            const updated = resolveAdjustmentAction(settings.get_enum(key), increases);
            const idx = actions.indexOf(updated);
            if (idx >= 0 && row.selected !== idx)
                row.selected = idx;
        });
        row.connect('destroy', () => settings.disconnect(changedId));

        return row;
    }
}
