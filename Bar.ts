import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'Bar',
  props: {
    name: {
      type: String,
      required: true
    }
  },
  setup(props) {
    return () =>
      h('input', {
        name: props.name
      })
  }
})
