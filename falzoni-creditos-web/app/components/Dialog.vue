<template>
    <v-dialog v-model="activeDialog" max-width="500">
        <v-card :title="title">
            <v-card-text>
                {{ content }}
            </v-card-text>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text="Fechar" @click="emit('close-dialog')"></v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<script lang="ts" setup>
const emit = defineEmits(['close-dialog']);

const activeDialog = ref(false);

onUpdated(() => {
    activeDialog.value = props.isActive;
});

const props = defineProps<{
    isActive: boolean,
    title: string,
    content: string
}>();

const closeDialog = () => {
    emit('close-dialog')
}
</script>