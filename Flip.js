!(function (root, factory) {
    if (typeof module !== 'undefined' && module.exports) module.exports = factory();
    else if (typeof define === 'function' && define.amd) define([], factory);
    else root.Flip = factory();
})(typeof self !== 'undefined' ? self : this, function () {
    const Flip = {
        // ==== variables ====
        
        check : false,
        filter : null,
        
        // ==== toggle ====
        
        toggle () {
            const html = document.documentElement;
            if (!this.check) {
                this.filter = html.style.filter;
                html.style.filter = this.filter + ' invert(0.9) hue-rotate(180deg)';
                document.querySelectorAll('img, video').forEach(el => {
                    el.dataset.oldFilter = el.style.filter;
                    el.style.filter = el.style.filter + ' invert(1) hue-rotate(180deg)';
                })
                this.check = true;
            } else {
                html.style.filter = this.filter;
                document.querySelectorAll('img, video').forEach(el => {
                el.style.filter = el.dataset.oldFilter || "";
                })
                this.check = false;
            }
        }
    }
    return Flip;
});