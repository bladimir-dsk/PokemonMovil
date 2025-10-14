# PokemonApp - React Native + Expo + TypeScript

Aplicación móvil desarrollada con React Native (Expo) que muestra un listado de Pokémon usando la api de (https://pokeapi.co/).  
Permite explorar Pokémon, ver detalles individuales, realizar búsquedas, y marcar favoritos de forma local en AsyncStorage.

--------------------------------------------------------

## Descripción del proyecto de prueba

consume la API pública de PokeAPI para mostrar una lista paginada de Pokémon.  
El usuario puede:
- Hacer scroll infinito.  
- Buscar Pokémon por nombre se implemento el metodo de busqueda de debounce.  
- Ver los detalles de cada Pokémon con su sprite, nombre, tipos y estadísticas.  
- Marcar y guardar Pokémon favoritos en almacenamiento local.  

Implemente React Query para manejar la caché de peticiones HTTP y optimizar el rendimiento....
pero estoy acostumbrado con axios ya que puedo configurar una interceptacion global para manejar los errores y los headers.
tambien se me facilita solo pasarle la url y el metodo para hacer la peticion.
-----------------------------------------------


## Pasos para instalación y ejecución

### Clonar el repositorio
```bash
git clone https://github.com/bladimir-dsk/PokemonMovil.git
cd PokemonMovil
```

### Instalar dependencias
```bash
npm install
```

### Ejecutar la aplicación
```bash
npm run start
```

### Ejecutar la aplicación en un emulador
```bash
npm run android
```
### Tiempo total invertido y decisiones técnicas clave.
Me llego el proyecto a las 12:30 pm, donde se me especifico que tenia 24 horas para terminar el proyecto.
Lo primero que hice fue actualizar y cambiarme de version de nodejs, ya que estaba trabajando en otro proyecto donde se requiere una version en especifico. 
Luego de eso, 
monten el proyecto con expo y empece a realizar las estructuras de carpetas y archivos.
en fin...
el total de tiempo me llevo aproximadamente 6 horas para terminar el proyecto, descanse un poco para ver si podia seguir mejorandolo al dia siguente ya que tenia asta las 12:30 pm para enviarlo.
