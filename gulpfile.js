const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');

// Compilar SASS
function compilaSass() {
    return gulp.src('./src/scss/style.scss')
        .pipe(sass({ outputStyle: 'compressed' }))
        .pipe(gulp.dest('./dist/css'));
}

// Minificar JS
function minificaJs() {
    return gulp.src('./src/js/script.js')
        .pipe(uglify())
        .pipe(gulp.dest('./dist/js'));
}

// Comprimir imagens
function comprimeImagens() {
    return gulp.src('./src/images/*')
        .pipe(imagemin())
        .pipe(gulp.dest('./dist/images'));
}

// Exportando tarefas
exports.sass = compilaSass;
exports.js = minificaJs;
exports.images = comprimeImagens;

// Tarefa padrão
exports.default = gulp.series(compilaSass, minificaJs, comprimeImagens);
