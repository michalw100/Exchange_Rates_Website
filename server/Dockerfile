FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build

WORKDIR /src

COPY server.sln ./
COPY server/server.csproj ./server/

RUN dotnet restore server/server.csproj

COPY server/ ./server/

RUN dotnet build server/server.csproj -c Release -o /app
RUN dotnet publish server/server.csproj -c Release -o /app

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime

WORKDIR /app


COPY --from=build /app ./

EXPOSE 7082

ENTRYPOINT ["dotnet", "server.dll"]
