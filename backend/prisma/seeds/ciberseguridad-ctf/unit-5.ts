import { makeUnit, type CtfLesson } from './common';
const lessons:CtfLesson[]=[
{title:'Anatomía JWT y validación de algoritmo en simulador local',xp:90,objective:'Descompón cabecera y payload JWT de ejemplo y rechaza `alg=none` en un validador simulado.',theory:'JWT compacto tiene tres segmentos Base64URL; el payload suele ser legible y no está cifrado. El verificador fija una allowlist de algoritmos y valida firma, expiración y emisor. Nunca se debe confiar en el algoritmo anunciado por un token.',comparison:'Decodificar un payload no verifica la firma. Un token autoafirmado con `none` no constituye autenticación válida.',flag:'FLAG{jwt_algoritmo_revisado}',mode:'dual',examples:[
{code:'import base64, json\ndef dec(s):\n    return json.loads(base64.urlsafe_b64decode(s+"="*((4-len(s)%4)%4)))\nheader=base64.urlsafe_b64encode(b"{\\"alg\\":\\"none\\",\\"typ\\":\\"JWT\\"}").decode().rstrip("=")\nprint(dec(header)["alg"])',output:'none'},
{code:'algoritmo="HS256"\npermitidos={"HS256"}\nprint("ACEPTADO" if algoritmo in permitidos else "RECHAZADO")',output:'ACEPTADO'}],exercises:[
{solution:'import base64\nraw=b"role=viewer"\nsegment=base64.urlsafe_b64encode(raw).decode().rstrip("=")\nprint(base64.urlsafe_b64decode(segment+"="*((4-len(segment)%4)%4)).decode())',output:'role=viewer'},
{solution:'alg="none"\npermitidos={"HS256"}\nprint("RECHAZADO" if alg not in permitidos else "REVISAR_FIRMA")',output:'RECHAZADO'},
{solution:'claims={"exp":200,"role":"reader"}\nahora=100\nprint(claims["exp"]>ahora)',output:'True'},
{solution:'cabecera={"alg":"HS256","typ":"JWT"}\npermitidos={"HS256"}\nprint("REVISAR_FIRMA" if cabecera["alg"] in permitidos else "BLOQUEADO")',output:'REVISAR_FIRMA'}]},
{title:'Cookies, sesiones y prevención de fijación',xp:95,objective:'Comprueba atributos de cookie y rota el identificador de sesión al cambiar el estado de autenticación.',theory:'HttpOnly impide acceso desde JavaScript del navegador; Secure limita envío a HTTPS; SameSite reduce ciertos envíos cross-site. La sesión debe regenerarse al autenticar y expirar con una política razonable. La simulación trabaja con diccionarios, sin navegador ni red.',comparison:'Una cookie Secure no cifra por sí sola el contenido y SameSite no reemplaza CSRF ni autorización.',mode:'patch',examples:[
{code:'cookie={"httponly":True,"secure":True,"samesite":"Lax"}\nprint(sum([cookie["httponly"],cookie["secure"],cookie["samesite"]=="Lax"]))',output:'3'},
{code:'antes="sid-temporal"\ndespues="sid-rotada"\nprint(antes!=despues)',output:'True'}],exercises:[
{solution:'cookie={"httponly":True,"secure":True,"samesite":"Strict"}\nprint(cookie["httponly"] and cookie["secure"])',output:'True'},
{solution:'sesion_anonima="sid-a"\nsesion_autenticada="sid-b"\nprint("ROTADA" if sesion_anonima!=sesion_autenticada else "REUTILIZADA")',output:'ROTADA'},
{solution:'cookie={"secure":False,"httponly":True}\nprint("REVISAR" if not cookie["secure"] else "OK")',output:'REVISAR'},
{solution:'sesion={"user":"ana","expires":150}\nahora=200\nprint("EXPIRADA" if ahora>=sesion["expires"] else "ACTIVA")',output:'EXPIRADA'}]},
{title:'Endurecimiento de validador JWT: firma, expiración y rol',xp:100,objective:'Valida algoritmo permitido, expiración, firma HMAC constante y rol de menor privilegio en un token sintético.',theory:'Un validador seguro fija HS256, calcula HMAC sobre los segmentos exactos, compara con `hmac.compare_digest` y rechaza tokens expirados. El servidor decide permisos a partir de claims validados; el rol no se acepta desde un campo no firmado.',comparison:'Comprobar solo la forma de tres segmentos o decodificar claims deja el token sin autenticar.',flag:'FLAG{validador_jwt_endurecido}',mode:'patch',examples:[
{code:'import hmac, hashlib\nclave=b"demo-local"\nmensaje=b"header.payload"\nfirma=hmac.new(clave,mensaje,hashlib.sha256).hexdigest()\nprint(hmac.compare_digest(firma,hmac.new(clave,mensaje,hashlib.sha256).hexdigest()))',output:'True'},
{code:'claims={"exp":500,"role":"reader"}\nprint(claims["role"] if claims["exp"]>100 else "EXPIRADO")',output:'reader'}],exercises:[
{solution:'import hmac, hashlib\nfirma=hmac.new(b"k",b"a.b",hashlib.sha256).hexdigest()\nprint(hmac.compare_digest(firma,hmac.new(b"k",b"a.b",hashlib.sha256).hexdigest()))',output:'True'},
{solution:'permitidos={"HS256"}\nprint("OK" if "HS256" in permitidos else "DENEGADO")',output:'OK'},
{solution:'token={"exp":90}\nahora=100\nprint("EXPIRADO" if token["exp"]<=ahora else "VIGENTE")',output:'EXPIRADO'},
{solution:'roles_permitidos={"reader","editor"}\nrol="admin"\nprint("ACEPTADO" if rol in roles_permitidos else "DENEGADO")',output:'DENEGADO'}]},
];
export const unit5=makeUnit(5,'autenticacion-sesiones-y-jwt','Autenticación, sesiones y JWT','Validación de tokens y controles de sesión con datos locales ficticios.',0,lessons,220,2);
