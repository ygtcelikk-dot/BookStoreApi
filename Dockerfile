
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["BookstoreApi.csproj", "./"]
RUN dotnet restore "./BookstoreApi.csproj"
COPY . .
RUN dotnet publish "BookstoreApi.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "BookstoreApi.dll"]