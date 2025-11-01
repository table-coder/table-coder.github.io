const t = document.querySelector('#CPU_S');
if (t) {
  t.remove();
}
const CPU_S = document.createElement("script");
CPU_S.id = "CPU_S";
CPU_S.src = "https://raw.githubusercontent.com/table-coder/saun16/refs/heads/main/cpu/main.js";

vm.extensionManager.loadExtensionURL("https://raw.githubusercontent.com/table-coder/saun16/refs/heads/main/a/c/Buffers.js");

document.body.appendChild(CPU_S);
