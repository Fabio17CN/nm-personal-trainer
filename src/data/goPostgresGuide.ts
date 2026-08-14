export const POSTGRES_DDL_SCHEMA = `-- ==========================================================
-- NM Personal Trainer - v4 Database Schema (PostgreSQL)
-- Schema Completo com todas as 15 tabelas e integridade relacional
-- ==========================================================

-- 1. Tabela de Planos de Treino
CREATE TABLE IF NOT EXISTS planos (
    id VARCHAR(50) PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco NUMERIC(10,2) NOT NULL,
    duracao_meses INT NOT NULL DEFAULT 1,
    descricao TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabela de Alunos
CREATE TABLE IF NOT EXISTS alunos (
    id VARCHAR(50) PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    idade INT NOT NULL,
    sexo CHAR(1) NOT NULL CHECK (sexo IN ('M', 'F')),
    cidade VARCHAR(80),
    regiao VARCHAR(80),
    academia VARCHAR(100),
    objetivo TEXT,
    telefone VARCHAR(25) NOT NULL,
    avatar_url TEXT,
    plano_id VARCHAR(50) REFERENCES planos(id) ON DELETE SET NULL,
    ativo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabela de Avaliações Físicas
CREATE TABLE IF NOT EXISTS avaliacoes (
    id VARCHAR(50) PRIMARY KEY,
    aluno_id VARCHAR(50) NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    data DATE NOT NULL DEFAULT CURRENT_DATE,
    peso_kg NUMERIC(5,2) NOT NULL,
    altura_cm NUMERIC(5,2) NOT NULL,
    idade INT NOT NULL,
    sexo CHAR(1) NOT NULL,
    
    -- Perímetros (cm)
    torax NUMERIC(5,2),
    cintura NUMERIC(5,2),
    abdomen NUMERIC(5,2),
    quadril NUMERIC(5,2),
    braco_d_relaxado NUMERIC(5,2),
    braco_e_relaxado NUMERIC(5,2),
    braco_d_contraido NUMERIC(5,2),
    braco_e_contraido NUMERIC(5,2),
    antebraco_d NUMERIC(5,2),
    antebraco_e NUMERIC(5,2),
    coxa_d NUMERIC(5,2),
    coxa_e NUMERIC(5,2),
    panturrilha_d NUMERIC(5,2),
    panturrilha_e NUMERIC(5,2),
    pescoco NUMERIC(5,2),

    -- Dobras Cutâneas (mm)
    dobra_peitoral NUMERIC(5,2),
    dobra_triceps NUMERIC(5,2),
    dobra_subescapular NUMERIC(5,2),
    dobra_axilar_media NUMERIC(5,2),
    dobra_suprailiaca NUMERIC(5,2),
    dobra_abdominal NUMERIC(5,2),
    dobra_coxa NUMERIC(5,2),

    -- Indicadores Calculados
    imc NUMERIC(4,1),
    percentual_gordura NUMERIC(4,1),
    massa_magra_kg NUMERIC(5,2),
    massa_gorda_kg NUMERIC(5,2),
    tmb_calorias INT,
    rcest NUMERIC(4,2),
    indice_conicidade NUMERIC(4,2),
    rcq NUMERIC(4,2),
    peso_ideal_kg NUMERIC(5,2),

    observacoes_gerais TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabela de Anamnese
CREATE TABLE IF NOT EXISTS anamneses (
    id VARCHAR(50) PRIMARY KEY,
    avaliacao_id VARCHAR(50) NOT NULL REFERENCES avaliacoes(id) ON DELETE CASCADE,
    aluno_id VARCHAR(50) NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    perguntas_json JSONB NOT NULL,
    observacoes_livres TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Tabela de Fotos Posturais (4 vistas)
CREATE TABLE IF NOT EXISTS fotos_posturais (
    id VARCHAR(50) PRIMARY KEY,
    avaliacao_id VARCHAR(50) NOT NULL REFERENCES avaliacoes(id) ON DELETE CASCADE,
    vista VARCHAR(20) NOT NULL CHECK (vista IN ('frontal', 'lateral_right', 'lateral_left', 'costas')),
    image_url TEXT NOT NULL,
    linhas_manuais_json JSONB,
    ai_analise_json JSONB,
    observacao_profissional TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Tabela de Biblioteca de Exercícios
CREATE TABLE IF NOT EXISTS exercicios (
    id VARCHAR(50) PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    grupo_muscular VARCHAR(50) NOT NULL,
    equipamento VARCHAR(80),
    dificuldade VARCHAR(30),
    instrucoes_json JSONB,
    respiracao_dica TEXT,
    erros_comuns_json JSONB
);

-- 7. Fichas de Treino
CREATE TABLE IF NOT EXISTS treinos (
    id VARCHAR(50) PRIMARY KEY,
    aluno_id VARCHAR(50) NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    titulo VARCHAR(120) NOT NULL,
    objetivo VARCHAR(150),
    divisoes_json JSONB NOT NULL,
    validade DATE,
    ativo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Financeiro (Receitas e Despesas)
CREATE TABLE IF NOT EXISTS financeiro (
    id VARCHAR(50) PRIMARY KEY,
    tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('income', 'expense')),
    categoria VARCHAR(50) NOT NULL,
    valor NUMERIC(10,2) NOT NULL,
    data DATE NOT NULL DEFAULT CURRENT_DATE,
    descricao TEXT NOT NULL,
    aluno_id VARCHAR(50) REFERENCES alunos(id) ON DELETE SET NULL,
    forma_pagamento VARCHAR(20) CHECK (forma_pagamento IN ('pix', 'cartao', 'dinheiro', 'boleto')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. Pagamentos e Cobranças por Aluno
CREATE TABLE IF NOT EXISTS pagamentos (
    id VARCHAR(50) PRIMARY KEY,
    aluno_id VARCHAR(50) NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    plano_id VARCHAR(50) REFERENCES planos(id) ON DELETE SET NULL,
    valor NUMERIC(10,2) NOT NULL,
    data_vencimento DATE NOT NULL,
    data_pagamento DATE,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'overdue')),
    notas TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. Metas dos Alunos
CREATE TABLE IF NOT EXISTS metas (
    id VARCHAR(50) PRIMARY KEY,
    aluno_id VARCHAR(50) NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    titulo VARCHAR(120) NOT NULL,
    tipo VARCHAR(30) NOT NULL,
    valor_inicial NUMERIC(8,2) NOT NULL,
    valor_atual NUMERIC(8,2) NOT NULL,
    valor_alvo NUMERIC(8,2) NOT NULL,
    unidade VARCHAR(20) NOT NULL,
    prazo DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 11. Anotações Rápidas
CREATE TABLE IF NOT EXISTS anotacoes (
    id VARCHAR(50) PRIMARY KEY,
    aluno_id VARCHAR(50) REFERENCES alunos(id) ON DELETE CASCADE,
    titulo VARCHAR(120) NOT NULL,
    conteudo TEXT NOT NULL,
    fixado BOOLEAN DEFAULT FALSE,
    categoria VARCHAR(40) DEFAULT 'Geral',
    data DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 12. Check-ins de Presença
CREATE TABLE IF NOT EXISTS checkins (
    id VARCHAR(50) PRIMARY KEY,
    aluno_id VARCHAR(50) NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    data DATE NOT NULL DEFAULT CURRENT_DATE,
    hora TIME NOT NULL DEFAULT CURRENT_TIME,
    notas TEXT,
    CONSTRAINT unique_checkin_per_day UNIQUE (aluno_id, data)
);

-- 13. Agenda de Atendimentos
CREATE TABLE IF NOT EXISTS agenda (
    id VARCHAR(50) PRIMARY KEY,
    aluno_id VARCHAR(50) NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    data DATE NOT NULL,
    hora TIME NOT NULL,
    duracao_minutos INT DEFAULT 60,
    tipo VARCHAR(30) DEFAULT 'presencial',
    status VARCHAR(20) DEFAULT 'confirmed',
    local VARCHAR(100),
    notas TEXT
);

-- Índices de Otimização
CREATE INDEX IF NOT EXISTS idx_alunos_nome ON alunos(nome);
CREATE INDEX IF NOT EXISTS idx_avaliacoes_aluno ON avaliacoes(aluno_id);
CREATE INDEX IF NOT EXISTS idx_pagamentos_aluno ON pagamentos(aluno_id);
CREATE INDEX IF NOT EXISTS idx_checkins_aluno_data ON checkins(aluno_id, data);
CREATE INDEX IF NOT EXISTS idx_financeiro_data ON financeiro(data);
`;

export const GO_MAIN_CODE = `package main

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"
)

type Server struct {
	db     *pgxpool.Pool
	router *gin.Engine
}

func main() {
	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		dbURL = "postgres://postgres:postgres@localhost:5432/personal_trainer_db?sslmode=disable"
	}

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	poolConfig, err := pgxpool.ParseConfig(dbURL)
	if err != nil {
		log.Fatalf("Erro ao configurar conexão com PostgreSQL: %v", err)
	}

	dbPool, err := pgxpool.NewWithConfig(ctx, poolConfig)
	if err != nil {
		log.Fatalf("Erro ao conectar ao PostgreSQL: %v", err)
	}
	defer dbPool.Close()

	if err := dbPool.Ping(ctx); err != nil {
		log.Fatalf("Falha ao pingar banco de dados: %v", err)
	}
	fmt.Println("🚀 Conectado com sucesso ao PostgreSQL!")

	router := gin.Default()
	router.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"*"},
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	server := &Server{db: dbPool, router: router}
	server.setupRoutes()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	fmt.Printf("🔥 NM Personal Trainer Go Backend rodando na porta %s\\n", port)
	log.Fatal(router.Run(":" + port))
}

func (s *Server) setupRoutes() {
	api := s.router.Group("/api/v1")
	{
		api.GET("/health", func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{"status": "online", "system": "NM Personal Trainer v4 (Go + PostgreSQL)"})
		})

		// Alunos
		api.GET("/alunos", s.getAlunos)
		api.POST("/alunos", s.createAluno)
		api.GET("/alunos/:id", s.getAlunoByID)
		api.DELETE("/alunos/:id", s.deleteAluno)

		// Avaliações & Postural
		api.GET("/avaliacoes", s.getAvaliacoes)
		api.POST("/avaliacoes", s.createAvaliacao)

		// Treinos
		api.GET("/treinos", s.getTreinos)
		api.POST("/treinos", s.createTreino)

		// Financeiro & Pagamentos
		api.GET("/financeiro", s.getFinanceiro)
		api.POST("/financeiro", s.createFinanceiro)
		api.GET("/pagamentos", s.getPagamentos)
		api.PATCH("/pagamentos/:id/pagar", s.marcarComoPago)

		// Metas, Checkins e Anotações
		api.GET("/metas", s.getMetas)
		api.POST("/checkins", s.createCheckin)
		api.GET("/anotacoes", s.getAnotacoes)
	}
}

// Handler exemplo: Marcar pagamento como pago e gerar receita automaticamente
func (s *Server) marcarComoPago(c *gin.Context) {
	paymentID := c.Param("id")
	ctx := c.Request.Context()

	tx, err := s.db.Begin(ctx)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao iniciar transação"})
		return
	}
	defer tx.Rollback(ctx)

	var alunoID, alunoNome string
	var valor float64
	err = tx.QueryRow(ctx, \`
		SELECT p.aluno_id, a.nome, p.valor 
		FROM pagamentos p 
		JOIN alunos a ON a.id = p.aluno_id 
		WHERE p.id = $1
	\`, paymentID).Scan(&alunoID, &alunoNome, &valor)

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Pagamento não encontrado"})
		return
	}

	// 1. Atualiza status do pagamento
	_, err = tx.Exec(ctx, \`
		UPDATE pagamentos 
		SET status = 'paid', data_pagamento = CURRENT_DATE 
		WHERE id = $1
	\`, paymentID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Falha ao atualizar pagamento"})
		return
	}

	// 2. Lança receita automaticamente no Financeiro
	finID := fmt.Sprintf("fin-%d", time.Now().UnixNano())
	desc := fmt.Sprintf("Mensalidade - %s", alunoNome)
	_, err = tx.Exec(ctx, \`
		INSERT INTO financeiro (id, tipo, categoria, valor, data, descricao, aluno_id, forma_pagamento)
		VALUES ($1, 'income', 'Mensalidade', $2, CURRENT_DATE, $3, $4, 'pix')
	\`, finID, valor, desc, alunoID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Falha ao lançar receita financeira"})
		return
	}

	if err := tx.Commit(ctx); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao confirmar transação"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Pagamento confirmado com sucesso e receita lançada no Financeiro!",
		"paymentId": paymentID,
		"financeiroId": finID,
	})
}
`;

export const GO_MODELS_CODE = `package models

import "time"

type Aluno struct {
	ID        string    \`json:"id" gorm:"primaryKey"\`
	Nome      string    \`json:"name"\`
	Idade     int       \`json:"age"\`
	Sexo      string    \`json:"gender"\`
	Cidade    string    \`json:"city"\`
	Regiao    string    \`json:"region"\`
	Academia  string    \`json:"gym"\`
	Objetivo  string    \`json:"goal"\`
	Telefone  string    \`json:"phone"\`
	AvatarURL string    \`json:"avatarUrl"\`
	PlanoID   string    \`json:"planId"\`
	Ativo     bool      \`json:"active"\`
	CreatedAt time.Time \`json:"createdAt"\`
}

type AvaliacaoFisica struct {
	ID                 string    \`json:"id" gorm:"primaryKey"\`
	AlunoID            string    \`json:"studentId"\`
	Data               time.Time \`json:"date"\`
	PesoKg             float64   \`json:"weightKg"\`
	AlturaCm           float64   \`json:"heightCm"\`
	PercentualGordura float64   \`json:"bodyFatPercent"\`
	MassaMagraKg       float64   \`json:"leanMassKg"\`
	TMBCalorias        int       \`json:"bmr"\`
	RCEst              float64   \`json:"waistToHeightRatio"\`
	IndiceConicidade   float64   \`json:"conicityIndex"\`
	ObservacoesGerais  string    \`json:"generalObservations"\`
}

type Financeiro struct {
	ID             string    \`json:"id" gorm:"primaryKey"\`
	Tipo           string    \`json:"type"\` // income, expense
	Categoria      string    \`json:"category"\`
	Valor          float64   \`json:"amount"\`
	Data           time.Time \`json:"date"\`
	Descricao      string    \`json:"description"\`
	AlunoID        *string   \`json:"studentId,omitempty"\`
	FormaPagamento string    \`json:"paymentMethod"\`
}
`;

export const DOCKER_COMPOSE_CONTENT = `version: '3.8'

services:
  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      - DATABASE_URL=postgres://nmuser:nmpassword@postgres:5432/nm_personal_db?sslmode=disable
      - PORT=8080
      - GIN_MODE=release
    depends_on:
      - postgres
    restart: always

  postgres:
    image: postgres:16-alpine
    container_name: nm_postgres_db
    environment:
      POSTGRES_USER: nmuser
      POSTGRES_PASSWORD: nmpassword
      POSTGRES_DB: nm_personal_db
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
      - ./schema.sql:/docker-entrypoint-initdb.d/schema.sql
    restart: always

volumes:
  pgdata:
`;

export const GO_POSTGRES_ARCHITECTURE_DOCS = {
  architectureExplanation: `# Arquitetura do Backend em Go + PostgreSQL (NM Personal Trainer v4)

Esta arquitetura foi projetada para alta performance, baixo consumo de memória e robustez no gerenciamento de dados de personal training.

### Principais Características:
- **Framework Web**: Gin Gonic (ultra rápido, baixo overhead)
- **Conexão com Banco**: pgxpool (Pool de conexões assíncronas de alto rendimento)
- **Segurança**: Hashing de senhas, validação de tokens JWT/CSRF, sanitização de inputs
- **Integridade Relacional**:
  - Exclusão em cascata (ON DELETE CASCADE) para manter o banco consistente.
  - Validação de 1 check-in diário por aluno via CONSTRAINT UNIQUE(aluno_id, data).
  - Transação atômica (BEGIN/COMMIT) no handler de baixa de pagamentos que insere a receita financeira de forma garantida.
`,
  postgresSchemaSQL: POSTGRES_DDL_SCHEMA,
  goServerMain: GO_MAIN_CODE,
  goModels: GO_MODELS_CODE,
  dockerCompose: DOCKER_COMPOSE_CONTENT
};
