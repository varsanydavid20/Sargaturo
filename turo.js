function hozzavalokFrissitese() {
 const beviteliMezo = document.getElementById("szemelyek");
 const szemelyek = Math.max(1, Number(beviteliMezo.value) || 1);
 document.getElementById("tej").textContent = (0.2 * szemelyek).toString();
 document.getElementById("tojas").textContent = (2 * szemelyek).toString();
 document.getElementById("cukor").textContent = szemelyek.toString();
        }
    