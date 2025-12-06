import { useForm } from "react-hook-form";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useCadastrarTreinamentos, useEditarTreinamentos } from "../../hooks/useTreinamentos";
import { useListaFuncionarios } from "../../hooks/useFuncionarios";
import { useListaTreinamentos } from "../../hooks/useTreinamentos";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const CadastroTreinamento = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { CadastrarTreinamento } = useCadastrarTreinamentos();
  const { EditarTreinamento } = useEditarTreinamentos();

  const funcionarios = useListaFuncionarios();       // <<--- lista de colaboradores
  const treinamentosExistentes = useListaTreinamentos(); // <<--- lista para dropdown Treinamento

  const [carregando, setCarregando] = useState(false);
  const [treinamento, setTreinamento] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  async function buscarTreinamentoPorId(id) {
    try {
      setCarregando(true);
      const res = await fetch(`http://localhost:5000/atribuicaotreinamentos/${id}`);
      if (!res.ok) throw new Error("Erro ao buscar treinamento");
      const dados = await res.json();
      setTreinamento(dados);
    } catch (error) {
      alert("Erro ao carregar dados do treinamento");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    if (id) buscarTreinamentoPorId(id);
  }, [id]);

  useEffect(() => {
    if (treinamento) reset(treinamento);
  }, [treinamento, reset]);

  const onSubmit = async (data) => {
    if (id) {
      const res = await EditarTreinamento(id, data);
      if (res) {
        alert("Treinamento atualizado com sucesso!");
        navigate("/treinamentos/gerenciar");
      } else {
        alert("Erro ao atualizar treinamento");
      }
    } else {
      const res = await CadastrarTreinamento(data);
      if (res) {
        alert("Treinamento atribuido com sucesso!");
        navigate("/treinamentos/gerenciar");
      } else {
        alert("Erro ao atribuir treinamento");
      }
    }
  };

  if (carregando) {
    return (
      <div
        style={{
          color: "white",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#223773",
          fontSize: "26px",
        }}
      >
        Carregando...
      </div>
    );
  }

  return (
    <div
      style={{
        color: "white",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#223773",
        padding: "40px 0",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1000px",
          backgroundColor: "#223773",
          padding: "40px 50px",
        }}
      >
        <h2
          style={{
            fontWeight: "bold",
            fontSize: "36px",
            marginBottom: "50px",
            marginLeft: "90px",
          }}
        >
          {id ? "Editar Treinamento" : "Atribuir Treinamento"}
        </h2>

        <Form
          onSubmit={handleSubmit(onSubmit)}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "25px",
            alignItems: "center",
          }}
        >
          {/* ----------------------------------- */}
          {/* DROPDOWN: COLABORADOR */}
          {/* ----------------------------------- */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "130%",
              maxWidth: "900px",
              gap: "20px",
            }}
          >
            <Form.Label
              style={{
                flex: "0 0 230px",
                textAlign: "right",
                fontWeight: "500",
                fontSize: "18px",
              }}
            >
              Nome do colaborador
            </Form.Label>

            <Form.Select
              {...register("colaborador", { required: true })}
              style={{
                flex: "1",
                height: "50px",
                fontSize: "16px",
                borderRadius: "8px",
                border: "1px solid #fff",
                padding: "10px 14px",
              }}
            >
              <option value="">Selecione um colaborador</option>

              {funcionarios.map((f) => (
                <option key={f.id} value={f.nome}>
                  {f.nome} — {f.matricula}
                </option>
              ))}
            </Form.Select>
          </div>

          {/* ----------------------------------- */}
          {/* DROPDOWN: NOME DO TREINAMENTO */}
          {/* ----------------------------------- */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "130%",
              maxWidth: "900px",
              gap: "20px",
            }}
          >
            <Form.Label
              style={{
                flex: "0 0 230px",
                textAlign: "right",
                fontWeight: "500",
                fontSize: "18px",
              }}
            >
              Nome do Treinamento
            </Form.Label>

            <Form.Select
              {...register("nomeTreinamento", { required: true })}
              style={{
                flex: "1",
                height: "50px",
                fontSize: "16px",
                borderRadius: "8px",
                border: "1px solid #fff",
                padding: "10px 14px",
              }}
            >
              <option value="">Selecione um treinamento</option>

              {treinamentosExistentes
                .filter((t) => t.nomeTreinamento)
                .map((t) => (
                  <option key={t.id} value={t.nomeTreinamento}>
                    {t.nomeTreinamento}
                  </option>
                ))}
            </Form.Select>
          </div>

          {/* DESCRIÇÃO */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "130%",
              maxWidth: "900px",
              gap: "20px",
            }}
          >
            <Form.Label
              style={{
                flex: "0 0 230px",
                textAlign: "right",
                fontWeight: "500",
                fontSize: "18px",
              }}
            >
              Descrição
            </Form.Label>

            <Form.Control
              type="text"
              {...register("descricao", { required: true })}
              style={{
                flex: "1",
                height: "50px",
                fontSize: "16px",
                borderRadius: "8px",
                border: "1px solid #fff",
                padding: "10px 14px",
                backgroundColor: "white",
                color: "#000",
              }}
            />
          </div>

          {/* VALIDADE */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "130%",
              maxWidth: "900px",
              gap: "20px",
            }}
          >
            <Form.Label
              style={{
                flex: "0 0 230px",
                textAlign: "right",
                fontWeight: "500",
                fontSize: "18px",
              }}
            >
              Validade (em meses)
            </Form.Label>

            <Form.Control
              type="number"
              {...register("validade", { required: true, min: 1 })}
              style={{
                flex: "1",
                height: "50px",
                fontSize: "16px",
                borderRadius: "8px",
                border: "1px solid #fff",
                padding: "10px 14px",
                backgroundColor: "white",
                color: "#000",
              }}
            />
          </div>

          <Button
            type="submit"
            style={{
              backgroundColor: "#15966B",
              border: "none",
              width: "220px",
              height: "50px",
              fontSize: "18px",
              fontWeight: "600",
              marginTop: "40px",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
            }}
          >
            SALVAR
          </Button>
        </Form>
      </div>
    </div>
  );
};

export default CadastroTreinamento;
