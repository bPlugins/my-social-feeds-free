// The ShortCode column of the feed list: clicking the shortcode copies it.
function bsbHandleShortcode(id) {
    var input = document.querySelector('#bsbFrontShortcode-' + id + ' input');
    var tooltip = document.querySelector('#bsbFrontShortcode-' + id + ' .tooltip');
    var __ = window.wp && wp.i18n ? wp.i18n.__ : function (text) { return text; };
    input.select();
    input.setSelectionRange(0, 30);
    document.execCommand('copy');
    tooltip.textContent = __('Copied Successfully!', 'my-social-feeds');
    setTimeout(function () {
        tooltip.textContent = __('Copy To Clipboard', 'my-social-feeds');
    }, 1500);
}
