<script setup lang='ts'>
defineProps({})
</script>

<template>
  <section>
    <svg version="1.1" id="L1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px"
      y="0px" viewBox="0 0 100 100" enable-background="new 0 0 100 100" xml:space="preserve">
      <circle fill="none" stroke="#fff" stroke-width="6" stroke-miterlimit="15" stroke-dasharray="14.2472,14.2472" cx="50"
        cy="50" r="47">
        <animateTransform attributeName="transform" attributeType="XML" type="rotate" dur="5s" from="0 50 50"
          to="360 50 50" repeatCount="indefinite" />
      </circle>
      <circle fill="none" stroke="#fff" stroke-width="1" stroke-miterlimit="10" stroke-dasharray="10,10" cx="50" cy="50"
        r="39">
        <animateTransform attributeName="transform" attributeType="XML" type="rotate" dur="5s" from="0 50 50"
          to="-360 50 50" repeatCount="indefinite" />
      </circle>
      <g fill="#fff">
        <rect x="30" y="35" width="5" height="30">
          <animateTransform attributeName="transform" dur="1s" type="translate" values="0 5 ; 0 -5; 0 5"
            repeatCount="indefinite" begin="0.1" />
        </rect>
        <rect x="40" y="35" width="5" height="30">
          <animateTransform attributeName="transform" dur="1s" type="translate" values="0 5 ; 0 -5; 0 5"
            repeatCount="indefinite" begin="0.2" />
        </rect>
        <rect x="50" y="35" width="5" height="30">
          <animateTransform attributeName="transform" dur="1s" type="translate" values="0 5 ; 0 -5; 0 5"
            repeatCount="indefinite" begin="0.3" />
        </rect>
        <rect x="60" y="35" width="5" height="30">
          <animateTransform attributeName="transform" dur="1s" type="translate" values="0 5 ; 0 -5; 0 5"
            repeatCount="indefinite" begin="0.4" />
        </rect>
        <rect x="70" y="35" width="5" height="30">
          <animateTransform attributeName="transform" dur="1s" type="translate" values="0 5 ; 0 -5; 0 5"
            repeatCount="indefinite" begin="0.5" />
        </rect>
      </g>
    </svg>
  </section>
</template>

<style scoped>
/* @import url(https://fonts.googleapis.com/css?family=Comfortaa:400,700,300); */

/* *,html{margin:0;padding:0} */


:root {
  --baseColor : #e74c3c;
  --fontColor : #fff;
}

section {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  display: grid;
  place-content: center;
  background-color: hsla(79 18% 9.4% / 0.7);
}

svg{
  width: 100px;
  height: 100px;
  margin: 20px;
  display:inline-block;
}
h1{
  text-align: center;
  color: var(--fontColor);
  margin: 0 0 100px;
  font-size: 34px;
  font-weight: 100;
  text-transform: uppercase;
  background-color: darken(var(--baseColor), 5);
  padding: 20px 0;
  b{
    font-weight: 700;
  }
}


.made-with-love{
  margin-top: 20px;
  padding: 10px;
  font-size: 10px;
  font-family: arial;
  color: #fff;
  i{
    font-style: normal;
    color: #fff;
    font-size: 14px;
    position: relative;
    top: 2px;
  }
  a{
    color: #fff;
    text-decoration: none;
    &:hover{
      text-decoration: underline;
    }
  }
}
</style>
