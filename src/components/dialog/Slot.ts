import { cloneVNode, defineComponent, Fragment, type VNode } from 'vue'

function findElementVNode(vnodes: VNode[]): VNode | null {
  for (const vnode of vnodes) {
    if (vnode.type === Fragment && Array.isArray(vnode.children)) {
      const found = findElementVNode(vnode.children as VNode[])
      if (found) return found
    } else if (
      typeof vnode.type === 'string' ||
      typeof vnode.type === 'object' ||
      typeof vnode.type === 'function'
    ) {
      return vnode
    }
  }
  return null
}

const Slot = defineComponent({
  name: 'DialogSlot',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const children = slots.default?.()
      if (!children?.length) return null

      // The default slot's children may be wrapped in a <slot />-emitted
      // Fragment VNode, so we drill in to find the first real element.
      const child = findElementVNode(children)
      if (!child) return null

      // cloneVNode internally calls mergeProps(child.props, attrs), which
      // composes class/style and chains event handlers. Doing the merge
      // ourselves before cloneVNode would cause handlers to fire twice.
      return cloneVNode(child, attrs)
    }
  },
})

export default Slot
