<script>
export default {
  data() {
    return {
      display: "0",
      firstOperand: null,
      operator: null,
      waitingForSecondOperand: false,
      buttons: [
        { text: "+", type: "operator" },
        { text: "-", type: "operator" },
        { text: "×", type: "operator" },
        { text: "÷", type: "operator" },
        { text: "7", type: "number" },
        { text: "8", type: "number" },
        { text: "9", type: "number" },
        { text: "=", type: "equal" },
        { text: "4", type: "number" },
        { text: "5", type: "number" },
        { text: "6", type: "number" },
        { text: "1", type: "number" },
        { text: "2", type: "number" },
        { text: "3", type: "number" },
        { text: "0", type: "number" },
        { text: ".", type: "dot" },
        { text: "AC", type: "ac" },
      ],
    };
  },
  methods: {
    // main handler button
    handleButton(btn) {
      if (btn.type === "number" || btn.type === "dot") {
        this.inputDigit(btn.text);
      } else if (btn.type === "operator") {
        this.handleOperator(btn.text);
      } else if (btn.type === "equal") {
        this.calculate();
      } else if (btn.type === "ac") {
        this.clear();
      }
    },

    // handling digit
    inputDigit(digit) {
      if (this.waitingForSecondOperand) {
        this.display = digit === "." ? "0." : digit;
        this.waitingForSecondOperand = false;
      } else {
        if (digit === "." && this.display.includes(".")) return;
        this.display =
          this.display === "0" && digit !== "." ? digit : this.display + digit;
      }
    },

    // handling operator
    handleOperator(nextOperator) {
      // convert symbols to JS operators
      const opMap = { "×": "*", "÷": "/" };
      const operator = opMap[nextOperator] || nextOperator;
      const inputValue = parseFloat(this.display);

      if (this.operator && this.waitingForSecondOperand) {
        this.operator = operator;
        return;
      }

      if (this.firstOperand == null) {
        this.firstOperand = inputValue;
      } else if (this.operator) {
        const result = this.performCalculation(
          this.operator,
          this.firstOperand,
          inputValue
        );
        this.display = String(result);
        this.firstOperand = result;
      }

      this.operator = operator;
      this.waitingForSecondOperand = true;
    },

    // handling equal
    calculate() {
      if (this.operator && !this.waitingForSecondOperand) {
        const inputValue = parseFloat(this.display);
        const result = this.performCalculation(
          this.operator,
          this.firstOperand,
          inputValue
        );
        this.display = String(result);
        this.firstOperand = result;
        this.operator = null;
        this.waitingForSecondOperand = false;
      }
    },

    // handling calcuation
    performCalculation(operator, firstOperand, secondOperand) {
      switch (operator) {
        case "+":
          return firstOperand + secondOperand;
        case "-":
          return firstOperand - secondOperand;
        case "*":
          return firstOperand * secondOperand;
        case "/":
          return secondOperand !== 0 ? firstOperand / secondOperand : "Error";
        default:
          return secondOperand;
      }
    },

    // handling ac
    clear() {
      this.display = "0";
      this.firstOperand = null;
      this.operator = null;
      this.waitingForSecondOperand = false;
    },
  },
};
</script>

<template>
  <div class="h-screen flex items-center justify-center bg-blue-300">
    <div class="shadow-lg w-1/4 rounded-2xl overflow-auto">
      <div class="bg-black text-white text-4xl flex items-end justify-end p-6">
        {{ display }}
      </div>
      <!-- buttons -->
      <div class="grid grid-cols-4">
        <button
          v-for="btn in buttons"
          :key="btn.text"
          @click="handleButton(btn)"
          :class="[
            'h-16 text-2xl border border-gray-400 focus:outline-none',
            btn.type === 'operator' || btn.type === 'ac' ? 'bg-gray-300' : '',
            btn.type === 'number' || btn.type === 'dot' ? 'bg-white' : '',
            btn.type === 'equal' ? 'row-span-4  h-full bg-orange-400' : '',
          ]"
        >
          {{ btn.text }}
        </button>
      </div>
    </div>
  </div>
</template>
