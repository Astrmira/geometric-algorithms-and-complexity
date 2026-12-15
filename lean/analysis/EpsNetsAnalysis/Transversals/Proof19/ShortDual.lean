module

public import EpsNetsAnalysis.Transversals.Proof19.Affine27

@[expose] public section
namespace EpsNets3D.Transversals.Hard.SparseCode
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Packing
variable {n k m t τ d : ℕ} {F I J : Type} [Field F] [Fintype F] [Fintype I]
  {H : J → Option F ↪ I} {f : Act I} {G : List (List ℕ)}

def Wide (k τ t m z : ℕ) :=
  4*k*m ≤ 4*z+5*m ∧ (m ≤ τ ∨ 2*k*m+2*t < 2*z+3*m)

def Fits (H : J → Option F ↪ I) (τ t : ℕ) :=
  ∀ A : Finset J, Wide (Fintype.card F+1) τ t A.card (scope H A).card

omit [Fintype I] [Field F] in
theorem expansion (w : Fits H τ t) (d : ℕ) : Expands H d :=
  fun A _ => (w A).1

theorem agrees (w : Fits H τ t) (b : τ ≤ d) {a : I → F} (s : wt a ≤ 2*t) :
    density H τ a = density H d a := by
  suffices h : Der H τ a ↔ Der H d a by simp only [density,h]
  refine ⟨fun g => g.mono b,?_⟩
  intro p
  obtain ⟨A,x,_,r,v,rfl⟩ := active p
  have z := total_loss r v
  exact ⟨A,x,(w A).2.resolve_right (by omega),r,rfl⟩

theorem same (w : Fits H τ t) (b : τ ≤ d) (a : Low (2*t) f) :
    moment H τ f = moment H d f := by
  induction a with
  | monoX S h =>
    rw [moment,moment,eval_X,eval_X]
    exact avg_congr fun x => agrees w b ((card_le_card (box_le (in_mask S x))).trans h)
  | add _ _ x y => rw [map_add,map_add,x,y]
  | smul _ _ x => rw [map_smul,map_smul,x]

theorem valid (w : Fits H τ t) : Relax (table H) t true (moment H τ) := by
  let d := τ+4*(t+1)
  have b : τ ≤ d := by omega
  have g : Relax (table H) t true (moment H d) := relaxation (expansion w d) (by omega)
  have s : State (moment H τ) t := by
    refine ⟨by rw [same w b (Low.one _),g.unit],?_⟩
    intro f l
    rw [same w b (l.sq.raise (by omega))]
    exact g.psd l
  refine ⟨s,fun j => ?_,s.bounds,?_⟩
  · intro f m u r
    rw [same w b (((Low.demand _).mul u.sq).raise (by omega))]
    exact g.cover _ u r
  intro _ j f m a h
  rw [same w b (((Low.miss _).mul a).raise (by omega))]
  exact g.clauses rfl _ a h

end
end EpsNets3D.Transversals.Hard.SparseCode
