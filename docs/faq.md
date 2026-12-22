## FAQ

__Does this plugin require configuration?__

No, simply install and activate the plugin and you'll be able to track iPad devices.

__Does this plugin work with Tag Manager?__

Yes, as long as you bundle matomo.js in your Matomo Configuration variable and enable "Register as default tracker".

__Why do I need this plugin? Why doesn't this functionality exist already?__

Matomo detects what device/user agent is sending requests to your Matomo server by using the user agent sent with the request to the web server.
iPads pretend to be Desktop devices to websites by sending a macOS desktop User Agent to prevent receiving mobile versions of websites which are not optimised for iPad screen sizes. This plugin detects iPads by looking for Safari with a macOS user agent on a device that reports touch points, and then overwrites the User Agent with that of an iPad so that Matomo can track it correctly.

__Are MacBooks with a touchscreen detected as iPads?__

They shouldn't be. Safari on macOS reports no touch points, even though some MacBooks now have a touchscreen, and other browsers are ignored by this plugin.

__Are other browsers on iPad detected?__

Brave is, and so are browsers that send the same user agent as Safari. Others are ignored when they request the desktop version of a website, because they can't be told apart safely from a browser on a touchscreen MacBook.
