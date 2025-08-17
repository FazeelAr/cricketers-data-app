from rest_framework.pagination import PageNumberPagination

class MyPagiantion(PageNumberPagination):
    page_size = 5
    page_query_param = 'q'
    page_size_query_param = 'records'