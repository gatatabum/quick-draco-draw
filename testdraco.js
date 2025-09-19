({
  name: "Test Draco",
  description: "Prueba básica",
  color: "#6A5ACD",
  blocks: [
    {
      opcode: "saludoDraco",
      blockType: "command",
      text: "Draco dice hola",
      func: "saludoDraco"
    }
  ],
  functions: {
    saludoDraco(args, util) {
      util.target.say("¡Hola! Soy Draco ??");
    }
  }
})
