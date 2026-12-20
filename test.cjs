const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
class CompItem {}
const layer = (index, inPoint, outPoint, startTime = 0) =>
    ({ index, inPoint, outPoint, startTime, name: 'Original' });

function run(tool, layers, answers, fps = 25, accept = true) {
    const comp = Object.assign(new CompItem(), {
        selectedLayers: layers.slice(), duration: 10, frameDuration: 1 / fps
    });
    const alerts = [];
    const events = [];
    const app = {
        project: { activeItem: comp },
        beginUndoGroup() { events.push('open'); },
        endUndoGroup() { events.push('close'); }
    };
    const src = fs.readFileSync(__dirname + '/' + tool + '.jsx', 'utf8');
    vm.runInNewContext(src, {
        CompItem, app, prompt: () => answers.shift(),
        alert: msg => alerts.push(msg), confirm: () => accept
    });
    assert.deepEqual(events, events.length ? ['open', 'close'] : []);
    return { comp, alerts, changed: events.length > 0 };
}

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8);
const top = layer(1, 1, 2), lower = layer(4, 2, 4, 0.5);
const group = [lower, top];
run('StaggerLayers', group, ['3']);
near(lower.startTime, -0.38);
near(top.startTime, 0);
const other = layer(2, 0, 2);
run('StaggerLayers', [top, other], ['-2'], 24);
near(other.startTime, 1 - 2 / 24);
for (const input of ['9999', '1.5', null]) {
    assert.equal(run('StaggerLayers', group, [input]).changed, false);
}
run('NumberShots', group, ['AD_', '009']);
assert.deepEqual(group.map(l => l.name), ['AD_010', 'AD_009']);
assert.equal(run('NumberShots', group, ['X', '1'], 25, false).changed, false);
top.locked = true;
assert.equal(run('NumberShots', group, ['X', '10']).changed, false);
assert.equal(run('StaggerLayers', group, ['1']).changed, false);
const area = run('FitWorkArea', group, ['2']).comp;
near(area.workAreaStart, 0.92);
near(area.workAreaDuration, 3.16);
const cut = run('FitWorkArea', [layer(1, -1, 12)], ['4']).comp;
near(cut.workAreaStart, 0);
near(cut.workAreaDuration, 10);
const fractional = run('FitWorkArea', [layer(1, 0.041, 0.079)], ['0']).comp;
near(fractional.workAreaStart, 0.04);
near(fractional.workAreaDuration, 0.04);
assert.equal(run('FitWorkArea', [layer(1, 11, 12)], ['0']).changed, false);
for (const tool of ['FitWorkArea', 'StaggerLayers', 'NumberShots']) {
    assert.equal(run(tool, [], []).changed, false);
}
console.log('All mock checks passed.');
