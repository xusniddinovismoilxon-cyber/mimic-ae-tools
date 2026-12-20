# Mimic AE Tools

Three standalone ExtendScript utilities for Adobe After Effects. Build a staggered title sequence, label the shots and preview just the section you need.

**Preview build** · MIT · English / [O‘zbekcha](#ozbekcha)

## Quick start

1. Choose **Code → Download ZIP** on GitHub and extract the archive.
2. Open a copy of a composition in After Effects. Select layers in the timeline.
3. Choose **File → Scripts → Run Script File…** and open one of the JSX files. Each script groups edits into one Undo step.

No installer, external libraries, file writes or network calls. The scripts use timeline order from top to bottom, regardless of selection order.

| Script | Try it | Result |
| --- | --- | --- |
| [StaggerLayers](StaggerLayers.jsx) | Select three layers with the top one starting at frame 20. Enter `3`. | In-points land at frames 20, 23 and 26. Use `-3` for 20, 17 and 14, or `0` to align them. |
| [NumberShots](NumberShots.jsx) | Enter `AD_` and `009`. Check the preview and confirm. | Layer names become `AD_009`, `AD_010` and `AD_011`. Source files stay unchanged. |
| [FitWorkArea](FitWorkArea.jsx) | Select layers spanning frames 20 to 60, with 60 as the exclusive out-point. Enter `4`. | The work area starts at 16 and ends at 64, covering 48 frames. |

### Before using a client project

- **StaggerLayers** moves whole layers. It preserves the top selected layer and replaces existing spacing. A move that leaves a shifted layer entirely outside the comp cancels the operation. Partial overlaps are allowed.
- **NumberShots** replaces names. Check expressions that reference layer names and watch for duplicates with unselected layers.
- Both editing scripts stop if any selected layer is locked. **FitWorkArea** can read locked layers. It ignores layers outside the comp, rounds out to whole frames and clips padding to the comp bounds.
- If After Effects reports an error mid-edit, inspect the timeline and undo any partial changes.

## O‘zbekcha

GitHub’da **Code → Download ZIP** tugmasini bosing va arxivni oching. Avval kompozitsiya nusxasida sinang. Timeline’da layerlarni tanlang va **File → Scripts → Run Script File…** orqali kerakli JSX faylini oching.

- **StaggerLayers** yuqoridagi tanlangan layerni joyida qoldiradi. `3` kiritsangiz, har bir keyingi layer oldingisidan 3 kadr kech boshlanadi. `0` barcha boshlanish nuqtalarini tenglashtiradi.
- **NumberShots** layerlarni yuqoridan pastga raqamlaydi. Masalan, `SHOT_` va `010` kiritsangiz, birinchi nom `SHOT_010` bo‘ladi. Eski nomlarga bog‘langan expressionlarni tekshiring.
- **FitWorkArea** tanlangan layerlar egallagan vaqt oralig‘iga Work Area’ni moslaydi. `5` kiritsangiz, kompozitsiya chegarasi ichida ikki tomondan 5 kadr qo‘shadi.

Dastlabki ikki skript uchun tanlangan layerlar qulfini oching. O‘zgarishlarni **Edit → Undo** bilan qaytarishingiz mumkin.

## Testing and feedback

Run `node test.cjs` in the extracted folder with Node.js 18 or newer. The checks execute the JSX files against a small simulation of the timeline API. They cover timing, padding, cancellation, locked layers and empty selections. Validation inside After Effects is still pending.

To test in AE, use a 10-second, 25 fps composition with three short solids. Try the examples above and undo each change. Repeat at 23.976 fps with a trimmed layer. Please report the AE version, OS, frame rate, input and expected versus actual result in [Issues](https://github.com/xusniddinovismoilxon-cyber/mimic-ae-tools/issues). Leave private footage out of reports.

[MIT License](LICENSE)
