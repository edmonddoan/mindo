# Mindo

A lightweight mind map studio built with HTML, CSS, and JavaScript. Open `dist/index.html` or serve `dist` with a static HTTP server.

Maps are automatically saved in this browser's local storage. Features include editable and draggable ideas, colored branches, node styles, notes, undo/redo, zoom and pan, outline view, favorites, JSON import/export, SVG and PNG export, and editable snapshot links.

Choose **New canvas** to start a page. On an open canvas, use **Add mind map** to start another map or copy one from another canvas. Each map has its own central idea and branches. When a canvas contains several maps, drag a central idea to move its whole map. Export and Share include every map on the canvas.

Hover over the canvas title to reveal the edit icon, then click the title to rename it. Press Enter to save or Escape to cancel. Click the star to add or remove the canvas from Favorites.

Adding or deleting an idea automatically spaces the branches around the central idea. Branches animate into place when you add an idea. Mindo respects your device's reduced motion setting. You can still drag ideas between changes, and Undo restores the previous ideas and their positions.

Use the chevron on a non-root idea to collapse or expand its branch. A dashed outline marks a collapsed branch. Each branch remembers its own state, so opening a parent keeps its nested collapsed branches tucked away. Use Left or Right with the idea focused to collapse or expand it. PNG and SVG reflect the visible canvas, while editable exports and snapshot links keep every branch and its state.

With the Select tool, drag a box from empty canvas to select every node it touches. Drag any selected node to move the group together, or click empty canvas to clear the selection. Use the Hand tool or hold Space while dragging to pan.

Nodes resize as you edit their labels. Long labels wrap, and SVG and PNG exports use the same line breaks. On phones, the canvas tools move to the bottom. Select a node and tap the pencil to edit it.

Drag a canvas by its dotted handle in the sidebar. The row follows your pointer while nearby rows make room. With the handle focused, use Up or Down to move it one place. Mindo remembers your order in this browser.

Use **Dark mode** at the bottom of the sidebar to switch the workspace appearance. Mindo follows the system appearance until you make a choice and then saves your preference in this browser.

Use the three-dot menu in the sidebar or My mind maps to favorite, remove, or rename a canvas. Removal asks for confirmation. Open Removed maps to restore a canvas, including after a reload in the same browser. My mind maps also contains Import canvas for editable JSON files.

Use the palette selector above the canvas to choose Bright, Tropical, Jewel, Sunset, Electric, or Garden. New canvases use Bright by default. Open the Node style panel to pick an idea's font, weight, size, and text color. A subtle underline marks an idea with a note. These choices travel with an editable JSON export or snapshot link.

Snapshot links contain a complete copy of the current map, including notes. They require the recipient to have access to the app. This app does not provide real-time collaboration or cross-device synchronization.

Keyboard shortcuts: Tab adds a child, Enter adds a sibling, F2 edits, Delete removes a branch, Ctrl Z undoes, Ctrl Shift Z redoes, Ctrl D duplicates, Ctrl 0 fits the view, and Space + drag pans. Use Command in place of Ctrl on macOS.
