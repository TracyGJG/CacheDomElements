# CacheDomElements

Utility module to collate references to DOM elements with an ID attribute starting with a dollar ($) sign.

The primary usecase for this module is to simplify access and manipulation of key DOM elements.

## Interface

The default exported function expects an optional parameter of a DOM element reference. If ommitted the `document.body` is assumes.

## Return value

After calling the function an object will be returned mapping element Id's (without the $ prefix) to their DOM elements.

## Exceptions

The function will through an exception (Error object) if elements are found with duplicate id's.
