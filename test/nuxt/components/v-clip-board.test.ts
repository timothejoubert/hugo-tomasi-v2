import { expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import VClipBoard from '~/components/VClipBoard.vue'

it('names the button with the copied text, once, without the animated letters', async () => {
    const wrapper = await mountSuspended(VClipBoard, { props: { content: 'hello@example.com' } })

    expect(wrapper.find('button').text()).toBe('hello@example.com')
})
