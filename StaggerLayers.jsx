// Mimic AE Tools | MIT | Run via File > Scripts > Run Script File
(function () {
    var title = "StaggerLayers";
    function warn(message) { alert(message, title); }
    var comp = app.project && app.project.activeItem;
    if (!(comp instanceof CompItem)) return warn("Open a composition first.");
    var layers = comp.selectedLayers;
    if (layers.length < 2) return warn("Select at least 2 layer(s).");
    var i;
    layers.sort(function (a, b) { return a.index - b.index; });
    for (i = 0; i < layers.length; i++) {
        if (layers[i].locked) return warn("Unlock layer " + layers[i].index + " first.");
    }
    var reply = prompt("Space layer in-points by how many frames? Negative reverses timing.", "3", title);
    if (reply === null) return;
    if (!/^\s*[+-]?\d+\s*$/.test(reply)) return warn("Enter a whole number of frames.");
    var step = Number(reply) * comp.frameDuration;
    var anchor = layers[0].inPoint;
    var starts = [];
    for (i = 1; i < layers.length; i++) {
        var layer = layers[i];
        var target = anchor + i * step;
        var delta = target - layer.inPoint;
        starts[i] = layer.startTime + delta;
        if (target >= comp.duration - 1e-7 || layer.outPoint + delta <= 1e-7 ||
            Math.abs(starts[i]) > 10800 || Math.abs(layer.outPoint + delta) > 10800 ||
            Math.abs(target) > 10800) {
            return warn("Layer " + layer.index + " would leave the timeline. Try a smaller step.");
        }
    }
    app.beginUndoGroup(title);
    try {
        for (i = 1; i < layers.length; i++) {
            layers[i].startTime = starts[i];
        }
    } catch (err) {
        warn("Stopped: " + err.toString() + "\nCheck the result. Undo any partial changes.");
    } finally {
        app.endUndoGroup();
    }
}());
