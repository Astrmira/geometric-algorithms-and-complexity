module

public import EpsNetsAnalysis.Transversals.Proof19.ProjectionMap

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Send
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J K U V : Type} {t d : ℕ} {u : U} {S T : Finset U}
  {p : Finset I → Finset U} {E : Exp I} {G : Exp U} {R : I → J → Prop} {Q : U → V → Prop}

def Request (G : Exp U) (t : ℕ) (S : Finset U) :=
  Local G t (demand S) ∧ Clause G t S

theorem Request.extend (w : State G t) (h : Request G t S) (a : S ⊆ T) : Request G t T := by
  constructor
  · intro f k q l
    have r : demand T = demand S + ∑ i ∈ T\S,bit i := by
      rw [demand,demand,line,line,←sum_sdiff a];ring
    rw [r,add_mul,map_add,sum_mul,map_sum]
    exact add_nonneg (h.1 q l) (sum_nonneg fun i _ => (w.bounds i).1 q l)
  intro f k q l
  have r : miss T * f = miss S * (miss (T\S)*f) := by
    rw [←mul_assoc,mul_comm (miss S),miss,miss,miss,prod_sdiff a]
  rw [r]
  apply h.2 ((Low.miss _).mul q)
  rw [card_sdiff_of_subset a]
  have := card_le_card a;omega

theorem always (z : pull p (bit u) = 1) (t : ℕ) (E : Exp I) :
    Request (push p E) t {u} := by
  constructor
  · intro f d _ _
    simp [pushed,demand,line,z]
  intro f d _ _
  simp [pushed,miss,lit,z]

theorem copied [Fintype I] (h : Simple p) (g : Relax R t true E) (j : J)
    (a : I → U) (b : Function.Injective a) (w : ∀ i, pull p (bit (a i)) = bit i) :
    Request (push p E) t ((req R j).image a) := by
  constructor
  · intro f d r l
    have s : pull p (demand ((req R j).image a)) = demand (req R j) := by
      rw [demand,line,sum_image b.injOn,map_sub,map_sum,map_one]
      simp only [w,demand,line]
    rw [pushed,map_mul,s,map_pow]
    exact g.cover j (h.degree r) l
  intro f d r l
  have s : pull p (miss ((req R j).image a)) = miss (req R j) := by
    rw [miss,prod_image b.injOn,map_prod,miss]
    simp only [lit,map_sub,map_one,w]
  rw [pushed,map_mul,s]
  rw [card_image_of_injective _ b] at l
  exact g.clauses rfl j (h.degree r) l

end
end EpsNets3D.Transversals.Hard.Send
