var divElement = document.getElementById('viz1783955845797');
var vizElement = divElement.getElementsByTagName('object')[0];

vizElement.style.width = "100%";
vizElement.style.height = "850px";

var scriptElement = document.createElement('script');
scriptElement.src = "https://public.tableau.com/javascripts/api/viz_v1.js";
vizElement.parentNode.insertBefore(scriptElement, vizElement);