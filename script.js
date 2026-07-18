(function() {
    'use strict';

    // 1. Find the History heading by ID
    const historyH2 = document.getElementById('History');

    if (!historyH2) {
        console.log('History section not found.');
        return;
    }

    // 2. Identify the "root" element to start removing from.
    // In modern Wikipedia skins, the <h2> is wrapped in a <div class="mw-heading">.
    // We need to target that wrapper if it exists, otherwise target the <h2> directly.
    let startNode = historyH2;
    if (historyH2.parentElement && historyH2.parentElement.classList.contains('mw-heading')) {
        startNode = historyH2.parentElement;
    }

    // 3. Collect elements to remove
    const elementsToRemove = [startNode];
    let sibling = startNode.nextElementSibling;

    while (sibling) {
        // STOP condition: If we hit the next H2 or a wrapper containing an H2
        const isNextHeader = sibling.tagName === 'H2' || 
                             (sibling.classList.contains('mw-heading') && sibling.querySelector('h2')) ||
                             sibling.classList.contains('mw-heading2');

        if (isNextHeader) {
            break; 
        }

        elementsToRemove.push(sibling);
        sibling = sibling.nextElementSibling;
    }

    // 4. Remove all collected elements from the DOM
    elementsToRemove.forEach(el => el.remove());
    console.log(`Removed History section and ${elementsToRemove.length - 1} content elements.`);

})();
