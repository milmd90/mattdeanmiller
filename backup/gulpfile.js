var gulp = require('gulp');
const sass = require('gulp-sass')(require('node-sass'));

gulp.task('default', function() {
  // place code for your default task here
});

gulp.task('sass', function () {
  return gulp.src('./public/sass/**/*.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(gulp.dest('./public/css'));
});
 
gulp.task('watch', function () {
  gulp.watch('./public/sass/**/*.scss', ['sass']);
});
