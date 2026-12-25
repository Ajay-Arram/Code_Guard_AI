from rest_framework import serializers
class LLMSerializer(serializers.Serializer):
    prompt=serializers.CharField(max_length=4000)