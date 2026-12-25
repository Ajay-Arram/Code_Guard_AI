
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.status import *
from .services.python_analyzer import analyze_python_code
from google import genai
from django.conf import settings
from .serializer import LLMSerializer


@api_view(['POST'])
def analyze_code(request):

    # 1. Read incoming data
    code = request.data.get('code')
    language = request.data.get('language')

    # 2. Validate required fields
    if not isinstance(code, str) or not code.strip():
        return Response(
            {
                "success": False,
                "message": "Code is required"
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    if not isinstance(language, str) or not language.strip():
        return Response(
            {
                "success": False,
                "message": "Language is required"
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    # 3. Normalize language
    language = language.strip().lower()

    # 4. Validate supported languages
    supported_languages = ["python", "java", "javascript", "c", "cpp"]

    if language not in supported_languages:
        return Response(
            {
                "success": False,
                "message": "Unsupported programming language",
                "supported_languages": supported_languages
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    # 5. Run Python analysis
    if language != "python":
        return Response(
            {
                "success": False,
                "message": f"{language} analyzer is not connected yet."
            },
            status=status.HTTP_501_NOT_IMPLEMENTED
        )

    try:
        result = analyze_python_code(code)

        return Response(
            {
                "success": True,
                "message": "Code analysis completed",
                "data": result
            },
            status=status.HTTP_200_OK
        )

    except ValueError as error:
        return Response(
            {
                "success": False,
                "message": str(error)
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    except RuntimeError as error:
        return Response(
            {
                "success": False,
                "message": str(error)
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


def getresponse(client,prompt):
    num=4
    for i in range(num):
        try:
            response=client.models.generate_content(
                model="gemini-3.5-flash",
                contents=prompt
            )
            return response.text
        except Exception as error:
            exp_message=str(error)
            if "503" in exp_message:
                import time
                time.sleep(2)
            if i==num-1:
                raise


@api_view(['GET','POST'])
def chatwithLLM(request):
    if request.method=='GET':
        return Response(status=HTTP_200_OK)
    if request.method=='POST':
        client=genai.Client(
            api_key=settings.GEMINI_API_KEY
        )
        s_obj=LLMSerializer(data=request.data)
        if s_obj.is_valid()==False:
            raise Response(status=HTTP_400_BAD_REQUEST)
        txt=getresponse(client,s_obj.validated_data['prompt'])
        return Response({"message":txt},status=HTTP_200_OK)