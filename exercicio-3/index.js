const valueInMeters = parseFloat(prompt("insira o valor em metros: "))

const choices = prompt (
  "escolha a alternativa que o valor em metros ira ser convertido: \n a)milímetro (mm) \n b)centímetro (cm) \n  c)decímetro (dm) \n d)decâmetro (dam) \n e)hectômetro (hm) \n f)quilômetro (km)"
).toLowerCase()

const millimeter = valueInMeters * 1000

const centimeter = valueInMeters * 100

const decimeter = valueInMeters  * 10

const dekameter = valueInMeters / 10

const hectometer = valueInMeters / 100

const kilometer = valueInMeters / 1000

switch (choices) {
  case "a" :
   alert ("resultado convertido : " + millimeter + " (mm)")
   break
   case "b" :
   alert ("resultado convertido : " + centimeter + " (cm)")
   break
   case "c" :
   alert ("resultado convertido : " + decimeter + " (dm)")
   break
   case "d" :
   alert ("resultado convertido : " + dekameter + " (dam)")
   break
   case "e" :
   alert ("resultado convertido : " + hectometer + " (hm)")
   break
   case "f" :
   alert ("resultado convertido : " + kilometer + " (km)")
   break
  default :
  alert("opção invalida")
}