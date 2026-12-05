const l=new URLSearchParams(window.location.search),e=l.get("level"),t=document.querySelector(".exit-btn");t&&e&&(t.href="level.html?level="+e+"&resume=1");
