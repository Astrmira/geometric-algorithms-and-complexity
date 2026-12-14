module

public import EpsNetsAnalysis.BinaryPrimal
public import EpsNetsAnalysis.Transversals.Remaining.UniformGrid

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob
open scoped Classical
noncomputable section

open BinaryGrid
abbrev Z3 := ℝ × ℝ × ℝ

def embed3 (n : ℕ) (x : Z3) : Point (n+3) :=
  Fin.cons x.1 (Fin.cons x.2.1 (Fin.cons x.2.2 (fun _ : Fin n => 0)))

theorem embed_inj (n : ℕ) : Function.Injective (embed3 n) := by
  rintro ⟨x,y,z⟩ ⟨a,b,c⟩ eq
  have l := congrFun eq 0
  have m := congrFun eq (Fin.succ 0)
  have t := congrFun eq (Fin.succ (Fin.succ 0))
  simp [embed3] at l m t
  exact Prod.ext l (Prod.ext m t)

def centre3 (n : ℕ) (B : ContinuousBall3 ℝ) := embed3 n (B.cx,B.cy,B.cz)

theorem lift_test (n : ℕ) (x : Z3) (B : ContinuousBall3 ℝ) :
    sqdist (embed3 n x) (centre3 n B) < B.rSq ↔ B.contains x := by
  simp [sqdist,embed3,centre3,Fin.sum_univ_succ,ContinuousBall3.contains,sq,add_assoc]

variable {d : ℕ} {I J : Type} [Fintype I] [Fintype J]

def Needs (x : I → Point d) (c : J → Point d) (ρ : J → ℝ) (ε k : ℝ) :=
  ∀ U : Finset I, (∀ j, ε*Fintype.card I < (univ.filter (fun i => sqdist (x i) (c j) < ρ j)).card →
    ∃ i ∈ U, sqdist (x i) (c j) < ρ j) → k ≤ U.card

theorem witness_table (D : 3 ≤ d) {ε : ℝ} (ep : 0 < ε) (small : ε ≤ 1/2) :
    ∃ (I J : Type) (_ : Fintype I) (_ : Fintype J) (_ : Nonempty I)
      (x : I → Point d) (c : J → Point d) (ρ : J → ℝ),
      Function.Injective x ∧ (∀ j, 0 < ρ j) ∧ Needs x c ρ ε (logBound ε) := by
  obtain ⟨n,rfl⟩ := Nat.exists_eq_add_of_le D
  rw [Nat.add_comm 3 n]
  obtain ⟨P,_,_,_,T,_,att,ne,hard⟩ := (primal_logarithmic ep small zero_lt_one).2.2
  choose B eq using fun j : T => att _ j.property
  let A : T → ContinuousBall3 ℝ := fun j => (B j).val
  let x : P → Point (n+3) := fun i => embed3 n i.val
  let c := fun j => centre3 n (A j)
  let ρ := fun j => (A j).rSq
  have bit (j : T) (i : P) : sqdist (x i) (c j) < ρ j ↔ finiteContains T j i.val := by
    have e : j.val = P.filter (A j).contains := by
      convert eq j using 1
      ext z; simp [A,restrictedContains]
    unfold finiteContains
    rw [e,mem_filter]
    exact (lift_test n i.val (A j)).trans (and_iff_right i.property).symm
  have size (j : T) :
      (P.filter (finiteContains T j)).card =
      (univ.filter (fun i : P => sqdist (x i) (c j) < ρ j)).card := by
    rw [← card_image_of_injective (univ.filter (fun i : P => sqdist (x i) (c j) < ρ j)) Subtype.val_injective]
    congr 1
    ext z
    simp [bit,and_comm]
  refine ⟨P,T,inferInstance,inferInstance,⟨⟨ne.choose,ne.choose_spec⟩⟩,x,c,ρ,
    (embed_inj n).comp Subtype.val_injective,fun j => (A j).rSq_pos,?_⟩
  intro U hit
  rw [← card_image_of_injective U Subtype.val_injective]
  refine hard _ ⟨?_,?_⟩
  · intro z h
    obtain ⟨i,_,rfl⟩ := mem_image.mp h
    exact i.property
  intro j u
  rw [size,← Fintype.card_coe] at u
  obtain ⟨i,h,b⟩ := hit _ u
  exact ⟨i.val,mem_image_of_mem _ h,(bit j i).mp b⟩

end
end EpsNets3D.Transversals.GridEntropy
