importScripts('engine.js')
onmessage=({data})=>postMessage(search(...data))
