<script lang="ts" setup>
	import Client from '@/modules/Base/Client.ts'
	import SharedApi from '@/modules/Base/SharedApi.ts'

	SharedApi.$message.value ??= useMessage()
	SharedApi.$notification.value ??= useNotification()
	SharedApi.$dialog.value ??= useDialog()
	SharedApi.$loadingBar.value ??= useLoadingBar()

	Client.events.emit('api.injected')
</script>

<template />