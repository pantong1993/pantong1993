<template>
  <div>
      <h3>{{ msg }}</h3>
      <button @click="add">+1</button>
      <span>{{ count }}</span>
  </div>
</template>

<script>
export default {
    data() {
        return {
            count: 0,
            msg: "hello"
        }
    },
    methods: {
        add(){
            this.count ++
        }
    }
};
</script>