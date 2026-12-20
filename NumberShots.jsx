// Mimic AE Tools | MIT | Run via File > Scripts > Run Script File
(function () {
    var title = "NumberShots";
    function warn(message) { alert(message, title); }
    var comp = app.project && app.project.activeItem;
    if (!(comp instanceof CompItem)) return warn("Open a composition first.");
    var layers = comp.selectedLayers;
    if (layers.length < 1) return warn("Select at least 1 layer(s).");
    var i;
    layers.sort(function (a, b) { return a.index - b.index; });
    for (i = 0; i < layers.length; i++) {
        if (layers[i].locked) return warn("Unlock layer " + layers[i].index + " first.");
    }
    var prefix = prompt("Shot prefix (replaces selected layer names)", "SHOT_", title);
    if (prefix === null) return;
    var first = prompt("First number, including padding", "010", title);
    if (first === null) return;
    if (!/^\d{1,8}$/.test(first)) return warn("Enter 1 to 8 digits, e.g. 001.");
    var names = [];
    for (i = 0; i < layers.length; i++) {
        var n = String(Number(first) + i);
        while (n.length < first.length) n = "0" + n;
        names.push(prefix + n);
    }
    if (!confirm("Rename " + layers.length + " layer(s) from top to bottom?\\n" +
        names[0] + " ... " + names[names.length - 1] +
        "\\nCheck expressions that refer to names.", false, title)) return;
    app.beginUndoGroup(title);
    try {
        for (i = 0; i < layers.length; i++) layers[i].name = names[i];
    } catch (err) {
        warn("Stopped: " + err.toString() + "\nCheck the result. Undo any partial changes.");
    } finally {
        app.endUndoGroup();
    }
}());
