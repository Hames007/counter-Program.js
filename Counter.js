let COUNT = 0

document.getElementById("decrease").onclick = () => {
    COUNT --
      document.getElementById("myH1").textContent = COUNT
}

document.getElementById("reset").onclick = () => {
    COUNT = 0
document.getElementById("myH1").textContent = COUNT
}

document.getElementById("increase").onclick = () => {
    COUNT ++
      document.getElementById("myH1").textContent = COUNT
}