(function () {
    function getIpadUserAgent() {
        var userAgent = navigator.userAgent;

        // Safari on iPad sends the same user agent as Safari on a Mac, but reports touch points.
        // Safari on a Mac reports none, even on a MacBook that has a touchscreen.
        if (!/Macintosh/i.test(userAgent) || !(navigator.maxTouchPoints > 1)) {
            return null;
        }

        // Other browsers may report touch points on a touchscreen MacBook, so only Safari is safe to detect.
        var version = userAgent.match(/Version\/(\d+(\.\d+)?)[.\d]* Safari\//);
        if (!version || /Chrome|Chromium/i.test(userAgent)) {
            return null;
        }

        var ipadUserAgent = userAgent.replace(
            /\([^)]+\) AppleWebKit/,
            '(iPad; CPU OS ' + version[1].replace('.', '_') + ' like Mac OS X) AppleWebKit'
        );

        // Older versions of Brave don't include their name in the user agent
        if (navigator.brave && !/Brave/i.test(ipadUserAgent)) {
            ipadUserAgent += ' Brave';
        }

        return ipadUserAgent;
    }

    function init() {
        var ipadUserAgent = getIpadUserAgent();
        if (!ipadUserAgent) {
            return;
        }

        // Runs for every tracker when it is created, so before its first tracking request is sent
        window.Matomo.on('TrackerSetup', function (tracker) {
            var userAgentParam = 'ua=' + encodeURIComponent(ipadUserAgent);
            var appendToTrackingUrl = tracker.appendToTrackingUrl;

            // Matomo only remembers the last value passed to appendToTrackingUrl, so keep the
            // user agent when the website calls this method as well. It is added last so that it is
            // used instead of the one from the BraveDetector plugin, whichever plugin is loaded first
            tracker.appendToTrackingUrl = function (queryString) {
                appendToTrackingUrl.call(tracker, (queryString ? queryString + '&' : '') + userAgentParam);
            };
            tracker.appendToTrackingUrl('');
        });
    }

    try {
        if (typeof window.Matomo === 'object') {
            init();
        } else {
            // this file was loaded separately, before matomo.js
            window.matomoPluginAsyncInit = window.matomoPluginAsyncInit || [];
            window.matomoPluginAsyncInit.push(init);
        }
    } catch (error) {
        console.error(error);
    }
})();
