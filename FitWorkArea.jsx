// Mimic AE Tools | MIT | Run via File > Scripts > Run Script File
(function () {
    var title = "FitWorkArea";
    function warn(message) { alert(message, title); }
    var comp = app.project && app.project.activeItem;
    if (!(comp instanceof CompItem)) return warn("Open a composition first.");
    var layers = comp.selectedLayers;
    if (layers.length < 1) return warn("Select at least 1 layer(s).");
    var i;
    layers.sort(function (a, b) { return a.index - b.index; });

    var reply = prompt("Extra frames on each side", "0", title);
    if (reply === null) return;
    if (!/^\s*\d+\s*$/.test(reply)) return warn("Enter a non-negative whole number.");
    var frame = comp.frameDuration;
    var total = Math.round(comp.duration / frame);
    var padding = Math.min(Number(reply), total);
    var left = total, right = 0;
    for (i = 0; i < layers.length; i++) {
        var a = Math.max(0, layers[i].inPoint);
        var b = Math.min(comp.duration, layers[i].outPoint);
        if (b <= a) continue;
        left = Math.min(left, Math.floor(a / frame + 1e-7));
        right = Math.max(right, Math.ceil(b / frame - 1e-7));
    }
    if (right <= left) return warn("No selected layer overlaps this composition.");
    left = Math.max(0, left - padding);
    right = Math.min(total, right + padding);
    app.beginUndoGroup(title);
    try {
        // Shrink first so the old duration cannot push the new end past the comp.
        comp.workAreaDuration = frame;
        comp.workAreaStart = left * frame;
        comp.workAreaDuration = Math.min(comp.duration - left * frame, (right - left) * frame);
    } catch (err) {
        warn("Stopped: " + err.toString() + "\nCheck the result. Undo any partial changes.");
    } finally {
        app.endUndoGroup();
    }
}());
