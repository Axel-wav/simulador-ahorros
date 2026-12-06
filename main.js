const META = 1000;
let ahorrado = 0;

function pedirAporte(saldoActual, metaTotal) {
  let monto = parseFloat(prompt(`Llevas ahorrado $${saldoActual} de $${metaTotal}.\n¿Cuanto dinero quieres depositar hoy?`));
  return monto;
}

const calcularFaltante = (metaTotal, saldoActual) => metaTotal - saldoActual;

function mostrarResultado(saldoFinal, metaTotal) {
  alert(`🎉 ¡Felicidades! Alcanzaste tu meta de $${metaTotal}. Total ahorrado: $${saldoFinal}`);
  console.log(`Meta cumplida. Total final en alcancía: $${saldoFinal}`);
}

while (ahorrado < META) {
  let aporte = pedirAporte(ahorrado, META);

  if (aporte > 0) {
    ahorrado += aporte;
    let restante = calcularFaltante(META, ahorrado);
    console.log(`Depositaste $${aporte}. Total: $${ahorrado}. Restante: $${restante > 0 ? restante : 0}`);
  } else if (aporte <= 0) {
    alert("⚠️ Tienes que ingresar un monto mayor a 0.");
  } else {
    alert("⚠️ Dato invalido. Por favor ingresa solo numeros.");
  }
}

mostrarResultado(ahorrado, META);