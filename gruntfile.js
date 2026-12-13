const browserSync = require('browser-sync').create()

module.exports = function(grunt) {
  grunt.loadNpmTasks('grunt-contrib-clean')
  grunt.loadNpmTasks('grunt-markdown')
  grunt.loadNpmTasks('grunt-contrib-less')
  grunt.loadNpmTasks('grunt-contrib-cssmin')
  grunt.loadNpmTasks('grunt-contrib-copy')
  grunt.loadNpmTasks('grunt-contrib-watch')
  grunt.loadTasks('./tasks')

  grunt.initConfig({
    clean: ['./dist'],
    markdown: {
      all: {
        files: [
          {
            cwd: 'src',
            expand: true,
            src: ['**/*.md', '!psp/**'],
            dest: 'dist/.',
            ext: '.html'
          },
          {
            cwd: 'src',
            expand: true,
            src: ['**/*.html', '!psp/**'],
            dest: 'dist/.',
            ext: '.html'
          }
        ],
        options: {
          template: 'src/layout.jst'
        }
      },
      // /psp is a small standalone microsite for the PSP Classifieds beta, so it has
      // its own layout rather than the main site's header and nav. Each page names
      // its title in a leading <!-- title: ... --> comment.
      psp: {
        files: [
          {
            cwd: 'src',
            expand: true,
            src: 'psp/**/*.html',
            dest: 'dist/.',
            ext: '.html'
          }
        ],
        options: {
          template: 'src/psp/layout.jst',
          templateContext: {},
          postCompile: function(html, context) {
            const title = html.match(/<!--\s*title:\s*(.*?)\s*-->/)
            context.title = title ? title[1] : 'PSP Classifieds'
          }
        }
      }
    },
    less: {
      all: {
        files: {
          'dist/css/site.css': 'src/css/site.less',
          'dist/css/psp.css': 'src/css/psp.less'
        }
      }
    },
    cssmin: {
      target: {
        files: {
          'dist/css/site.min.css': 'dist/css/site.css',
          'dist/css/psp.min.css': 'dist/css/psp.css'
        }
      }
    },
    copy: {
      all: {
        files: [
          {
            expand: true,
            cwd: 'src',
            src: ['favicon.ico', 'images/**'],
            dest: 'dist'
          },
          {
            expand: true,
            cwd: 'node_modules',
            src: ['bootstrap/dist/**', 'mailtoui/dist/**'],
            dest: 'dist/lib/'
          }
        ]
      }
    },
    watch: {
      scripts: {
        files: ['src/**/*.*'],
        tasks: ['gen'],
        options: {
          spawn: false
        }
      }
    }
  })

  grunt.registerTask('gen', [
    'clean',
    'markdown:all',
    'markdown:psp',
    'less:all',
    'cssmin',
    'copy',
    'rename'
  ])

  grunt.registerTask('build', ['gen'])

  grunt.registerTask('serve', function() {
    browserSync.init({
      server: './dist',
      files: ['dist/**/*'],
      open: true
    })
    grunt.task.run('watch')
  })
}
