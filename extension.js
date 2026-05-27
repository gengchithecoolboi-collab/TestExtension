{\rtf1\ansi\ansicpg1252\cocoartf2868
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 class MyBasicExtension \{\
    constructor(runtime) \{\
        this.runtime = runtime;\
    \}\
\
    /**\
     * Define the extension metadata and block structure.\
     */\
    getInfo() \{\
        return \{\
            id: 'myBasicExtension', // Unique ID for your extension\
            name: 'My Helper',      // Name displayed in the block menu\
            color1: '#4C97FF',      // Main block colour\
            color2: '#3373CC',      // Border colour\
            blocks: [\
                \{\
                    opcode: 'sayHello',\
                    blockType: 'reporter', // Returns a value (rounded block)\
                    text: 'say hello to [NAME]',\
                    arguments: \{\
                        NAME: \{\
                            type: 'string',\
                            defaultValue: 'Gandi'\
                        \}\
                    \}\
                \}\
            ]\
        \};\
    \}\
\
    /**\
     * The logic that runs when the 'sayHello' block is executed.\
     */\
    sayHello(args) \{\
        return `Hello, $\{args.NAME\}! Welcome to your custom extension.`;\
    \}\
\}\
\
// Register the extension with the Scratch/Gandi runtime\
(function() \{\
    var extensionInstance = new MyBasicExtension(window.vm.runtime);\
    var serviceName = window.vm.extensionManager._registerInternalExtension(extensionInstance);\
    window.vm.extensionManager._loadedExtensions.set(extensionInstance.getInfo().id, serviceName);\
\})();\
}