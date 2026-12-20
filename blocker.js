const pageBody = document.querySelector('body');
const config = { attributes: true, childList: true, subtree: true };

const popupBlocker = (mutationList, observer) => {
    mutationList = Array.from(mutationList);
    for (const mutation of mutationList) {
        if (mutation.type == 'childList') {
            const popup = document.getElementById('desktop-dynamic-upsell-dialog');
            if(mutation.target == popup) {
                popup.remove();
                pageBody.classList.remove("rpl-scroll-lock");
                popupObserver.disconnect();
            }
        }
    }
}

const popupObserver = new MutationObserver(popupBlocker);
popupObserver.observe(pageBody, config);