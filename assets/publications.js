const abstracts = Array.from(document.querySelectorAll('.paper-abstract'), (button) => ({
    button,
    panel: document.getElementById(button.getAttribute('aria-controls')),
})).filter(({ panel }) => panel);

function setAbstractExpanded({ button, panel }, expanded) {
    panel.hidden = !expanded;
    button.setAttribute('aria-expanded', String(expanded));
}

abstracts.forEach((abstract) => {
    const { button, panel } = abstract;
    setAbstractExpanded(abstract, false);
    button.hidden = false;

    button.addEventListener('click', () => {
        const open = panel.hidden;
        abstracts.forEach((item) => {
            setAbstractExpanded(item, item === abstract && open);
        });
    });
});

const pendingCodes = Array.from(document.querySelectorAll('.paper-code-pending'), (button) => ({
    button,
    status: document.getElementById(button.getAttribute('aria-controls')),
})).filter(({ status }) => status);

function setCodeExpanded({ button, status }, expanded) {
    status.hidden = !expanded;
    button.setAttribute('aria-expanded', String(expanded));
}

pendingCodes.forEach((code) => {
    const { button, status } = code;
    setCodeExpanded(code, false);
    button.hidden = false;
    button.addEventListener('click', () => {
        setCodeExpanded(code, status.hidden);
    });
});

const publicationList = document.getElementById('publication-list');

if (publicationList) {
    function revealHashTarget() {
        let fragment = window.location.hash.slice(1);
        if (!fragment) return;
        try {
            fragment = decodeURIComponent(fragment);
        } catch {
            // A malformed escape must not prevent the controls from initializing.
        }

        const target = document.getElementById(fragment);
        if (!target || !publicationList.contains(target)) return;

        let revealed = false;
        const targetAbstract = abstracts.find(({ panel }) => panel.contains(target));
        if (targetAbstract && targetAbstract.panel.hidden) {
            abstracts.forEach((abstract) => {
                setAbstractExpanded(abstract, abstract === targetAbstract);
            });
            revealed = true;
        }
        const targetCode = pendingCodes.find(({ status }) => status.contains(target));
        if (targetCode && targetCode.status.hidden) {
            setCodeExpanded(targetCode, true);
            revealed = true;
        }

        if (revealed) {
            window.requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
        }
    }

    revealHashTarget();
    window.addEventListener('hashchange', revealHashTarget);
}
