module

public import EpsNetsAnalysis.Transversals.Proof19.DirectedOpt

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {I J K V : Type} {d t : ℕ} {E : Exp I} {R : I → J → Prop}
  {x : V → Space d} {s : V}

variable [Fintype V] {p : V → Finset I → Finset V}
def batch (p : V → Finset I → Finset V) (A : Finset I) := pack (fun s => p s A)

theorem batch_bit (s y : V) :
    Send.pull (batch p) (bit (s,y)) = Send.pull (p s) (bit y) := by
  ext S
  simp [Send.pull_bit,batch]

theorem simple (h : ∀ s, Send.Simple (p s)) : Send.Simple (batch p) := by
  rintro ⟨s,y⟩
  simp only [batch_bit]
  exact h s y

theorem copies (a : ∀ s, Send.Copies R (outgoing x s) (p s)) :
    Send.Copies R (directed x) (batch p) := by
  rintro ⟨s,z⟩
  obtain ⟨y,b,c⟩|⟨j,f,h,u,l⟩ := a s z
  · exact .inl ⟨(s,y),⟨rfl,b⟩,(batch_bit _ _).trans c⟩
  refine .inr ⟨j,fun i => (s,f i),?_,fun i => (batch_bit _ _).trans (u i),fun i t => ⟨rfl,l i t⟩⟩
  intro i k e
  exact h (congrArg Prod.snd e)

theorem batch_cost (p : V → Finset I → Finset V) (E : Exp I) :
    push (batch p) E cost = ∑ s, push (p s) E cost := by
  simp only [Send.push_cost,Fintype.sum_prod_type,batch_bit]

omit [Fintype V] in
theorem fixed (B : Finset V) (h : Cover (outgoing x s) B) (R : I → J → Prop) :
    Send.Simple (fun _ : Finset I => B) ∧ Send.Copies R (outgoing x s) (fun _ => B) := by
  have r (y : V) (a : y ∈ B) : Send.pull (fun _ : Finset I => B) (bit y) = 1 := by
    ext;simp [Send.pull_bit,a]
  constructor
  · intro y
    by_cases t : y ∈ B
    · exact .inr (.inl (r y t))
    exact .inl (by ext;simp [Send.pull_bit,t])
  intro z
  obtain ⟨y,a,g⟩ := h z
  exact .inl ⟨y,g,r y a⟩

omit [Fintype V] in
theorem fixed_cost (B : Finset V) (h : State E t) :
    push (fun _ : Finset I => B) E cost = B.card := by
  have r : Send.pull (fun _ : Finset I => B) cost = (B.card:ℝ) • (1:Act I) := by
    ext;simp [Send.pull,Rank.cost]
  rw [Send.pushed,r,map_smul,h.unit,smul_eq_mul,mul_one]

end
end EpsNets3D.Transversals.Hard.Tower
