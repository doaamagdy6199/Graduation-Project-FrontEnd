<template>
  <div class="MyForm">
    <form @submit.prevent="submitForm">
      <div>
        <label for="f">First Name</label>
        <input v-model="firstname" type="text" id="f" />
        <p>The result is: {{ firstname }}</p>
      </div>

      <hr />

      <div>
        <label for="l">Last Name</label>
        <input v-model="lastname" type="text" id="l" />
      </div>

      <hr />

      <div>
        <label for="e">Email</label>
        <input v-model="email" type="email" id="e" />
      </div>

      <hr />

      <div>
        <label for="a">Age</label>
        <input v-model="age" type="number" id="a" />
      </div>

      <hr />

      <div class="checkbox">
        <h3>Favorite Operating Systems</h3>

        <label>
          <input type="checkbox" value="mac" v-model="os" />
          Mac
        </label>

        <label>
          <input type="checkbox" value="windows" v-model="os" />
          Windows
        </label>

        <label>
          <input type="checkbox" value="linux" v-model="os" />
          Linux
        </label>

        <p>Selected: {{ os }}</p>
      </div>

      <hr />

      <input type="submit" value="Submit" />
    </form>
  </div>
</template>

<script>
export default {
  name: "MyForm",
  data() {
    return {
      firstname: "",
      lastname: "",
      email: "",
      age: "",
      os: [],
    };
  },
  methods: {
    submitForm() {
      console.log("Form submitted:", {
        firstname: this.firstname,
        lastname: this.lastname,
        email: this.email,
        age: this.age,
        os: this.os,
      });
    },
  },
};
</script>

<style scoped>
.MyForm {
  width: 400px;
  margin: auto;
  padding: 20px;
}

.checkbox label {
  margin-right: 15px;
}

input[type="text"],
input[type="email"],
input[type="number"] {
  margin-left: 10px;
}

hr {
  margin: 15px 0;
}
</style>
