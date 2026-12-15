module

public import EpsNetsAnalysis.Transversals.Remaining.CombineWords

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable (G : Cubic V E) (D : Bundle E T g)

variable [Fintype T] (x : V → Bool) (u : E → Fin (2*g) → Bool) (z : T → CellV g → Bool)

def transit (e : E) : Fin (2*g) → Bool := middle g (x (G.left e))

def labels (e : E) : Socket g → Bool := signal (x (G.left e)) (x (G.right e)) (transit (g:=g) G x e)

def request (t : T) (a : Pin) :=
  labels G x (D.symm (t,a)).1 (D.symm (t,a)).2

def cells (t : T) := realize g (request G D x t)

omit [Fintype T] in
theorem delivery (e : E) : carried D (cells G D x) e = labels G x e := by
  funext q
  simp [carried,cells,port_real,request]

theorem no_excess :
    errors (matrix G D) (assign x (transit G x) (cells G D x)) = 2*Fintype.card T := by
  rw [assign_cost]
  simp_rw [delivery]
  have h (e) (l : Panel g) :
      lineLoss (x (G.left e)) (x (G.right e)) (transit G x e) (labels G x e) l = 0 :=
    signal_clean _ _ _ _
  simp [h,cells,realize_cost,mul_comm]

theorem ports_sum :
    ∑ t, size (request G D x t) = ∑ e, size (labels (g:=g) G x e) := by
  have h := carried_size D (cells G D x)
  simp_rw [delivery] at h
  exact h.symm

theorem saturated (h : Safe G x) :
    size (assign x (transit G x) (cells G D x)) =
    Fintype.card T * (8*sheets g) + Fintype.card E * (6*g) +
      Fintype.card V + 2*omitSize x := by
  have b : (∑ e, size (transit (g:=g) G x e)) + (∑ e, size (labels (g:=g) G x e)) =
      Fintype.card E * (6*g) + crossing G x := by
    have t := sum_congr (rfl : (univ : Finset E) = univ) fun e _ =>
      paid g (x (G.left e)) (x (G.right e))
    rw [sum_add_distrib,sum_add_distrib,sum_const,card_univ,smul_eq_mul] at t
    exact t
  have w := safe_credit h
  rw [assign_size]
  simp only [cells,realize_size]
  rw [sum_add_distrib,sum_const,card_univ,smul_eq_mul,ports_sum]
  omega

end
end EpsNets3D.Transversals.LongGap
