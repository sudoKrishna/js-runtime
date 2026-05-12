
export function createGlobals(filename : string) {
    const globals : any =  {
        console : {
            log : (...args : any[]) => process.stdout.write(args.join(' ') + '\n'),
            error : (...args : any[]) => process.stderr.write(args.join(' ') + '\n'),
            warn : (...args : any[]) => process.stdout.write('[warn]' + args.join(' ') + '\n')
        },
        process : {
            env : process.env,
            argv : process.argv,
            exit : (code = 0) => process.exit(code),
        },

        __filename: filename,
        __dirname: require('path').dirname(filename),
    };

    globals.global = globals;
    globals.globalThis = globals;

    return globals;

}