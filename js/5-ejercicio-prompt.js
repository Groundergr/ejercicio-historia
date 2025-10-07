const mago=prompt("Elige el nombre del mago");
let lugar=prompt("Elige el lugar");
let objeto=prompt("Qué objeto encontró");
let sentimiento=prompt("Qué sentimiento tenía el mago")
let frase=
`

<h2>Hola buenos días, soy un mago errante llamado <i>${mago}</i> y vivo en el <span style="color:red;">${lugar}</span>

<h2>Recorriendo el lugar encontré un <i>${objeto}</i> y mi sorpresa fue mayúscula
<span style="color:red;">${sentimiento}</span>
<br>
<br>

La historia ocurre en el ${lugar} <i>Bosque de los Ecos Susurrantes,</i> un lugar antiguo donde los árboles parecen murmurar fragmentos de
 conjuros olvidados y las raíces se enredan como si escondieran secretos milenarios. El bosque está siempre envuelto en una neblina plateada que vibra con magia latente. Nadie se aventura allí, excepto aquellos que saben escuchar los susurros.

El protagonista es ${mago}, estudioso de las corrientes mágicas y <b>buscador de reliquias perdidas.</b>
 De barba entrelazada con hilos de plata y ojos que reflejan constelaciones, Alarien no busca riquezas, sino conocimiento y poder ancestral.
<br>
<br>

Una mañana, guiado por sueños proféticos y un mapa incompleto hallado en un libro olvidado, Alarien se interna en el corazón del bosque. 
Durante días escucha los susurros del ${lugar}, hasta que uno de ellos, más claro que los demás, lo guía hacia un claro oculto tras una cortina de lianas vivas.

Allí, enterrado bajo una capa de hojas antiguas, encuentra un ${objeto} parecido a un espejo negro de obsidiana, del tamaño de una bandeja. 
Enmarcado con símbolos arcanos que giran lentamente, el espejo no refleja el cuerpo, sino el alma. Se trata del Espejo de Ombráelis, un artefacto legendario que permite ver las verdades más ocultas del mundo y de uno mismo.
<br>
<br>
<h2>Sentimiento de Asombro</h2>

${mago}, al tocar el${objeto} siente una vibración que recorre su brazo hasta el pecho. Su respiración se detiene. 
Sus ojos se llenan ${sentimiento} puedes pensar que de lágrimas, no de tristeza, sino de puro asombro. Ve fragmentos del pasado, del futuro, de realidades alternas. 
La inmensidad del conocimiento lo abruma. 
El asombro que siente es como una expansión de su alma: una mezcla de reverencia, vértigo y humildad ante lo desconocido.</h2>

<h2>Variación del Sentimiento:</h2>

Si en lugar del espejo, ${mago} encontrara un orbe flotante del tamaño de un meteorito, cubierto de runas que cambian cada segundo y que canta en lenguas que aún no han nacido —un objeto de un valor inmensamente superior y de poder cósmico— el asombro cambiaría de naturaleza.

Ya no sería un asombro contemplativo, sino un asombro tembloroso, cargado de una sensación de insignificancia y peligro. Alarien se sentiría pequeño ante el objeto, casi como un niño ante un sol viviente. Su mente se debatiría entre la fascinación y el miedo, consciente de que algo tan grande podría no solo transformarlo... sino también destruirlo.

` ;
document.write(frase);
/*const
prompt()*/