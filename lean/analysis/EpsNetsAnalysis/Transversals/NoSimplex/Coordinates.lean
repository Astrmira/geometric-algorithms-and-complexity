module

public import EpsNetsAnalysis.Transversals.NoSimplex.Body

@[expose] public section

namespace EpsNets3D.Transversals.NoSimplex
noncomputable section
open scoped Classical
open Finset

open Polyhedral Copies LiftFive Module
variable {I : Type} {d r : ℕ} {P : I → Form (Space r)} {ε : ℝ}


abbrev Pt (d : ℕ) := Fin d → ℝ
abbrev Eqn (d : ℕ) := ℝ × Pt d

def cost (p : Pt d) (a : Eqn d) := a.1+∑ j,a.2 j*p j

def pack (r : ℕ) : Eqn (5+r) →ₗ[ℝ] Space r where
  toFun x := (Fin.cons x.1 (fun j : Fin 5 => x.2 (Fin.castAdd r j)),
    fun j => x.2 (Fin.natAdd 5 j))
  map_add' x y := by
    refine Prod.ext ?_ rfl
    funext j
    cases j using Fin.cases <;> simp
  map_smul' a x := by
    refine Prod.ext ?_ rfl
    funext j
    cases j using Fin.cases <;> simp

theorem onto (r : ℕ) : Function.Surjective (pack r) := by
  rintro ⟨x,y⟩
  refine ⟨(x 0,Fin.append (fun j : Fin 5 => x j.succ) y),Prod.ext ?_ ?_⟩
  · funext i
    cases i using Fin.cases <;> simp [pack]
  funext i
  simp [pack]

theorem one_one (r : ℕ) : Function.Injective (pack r) :=
  (LinearMap.injective_iff_surjective_of_finrank_eq_finrank
    (by rw [dimension];simp [Eqn,Pt,finrank_prod];omega)).mpr (onto r)

theorem pack_origin (r : ℕ) : pack r (1,0)=origin r := by
  refine Prod.ext ?_ rfl
  funext i
  cases i using Fin.cases <;> simp [pack,c0,origin]

def coords (p : Form (Space r)) : Pt (5+r) := fun j =>
  p (pack r (0,Pi.single j 1))

theorem value (p : Form (Space r)) (q : p (origin r)=1) (a : Eqn (5+r)) :
    cost (coords p) a=p (pack r a) := by
  have u : a=a.1 • ((1,0) : Eqn (5+r))+
      ∑ j : Fin (5+r),a.2 j • ((0,Pi.single j 1) : Eqn (5+r)) := by
    refine Prod.ext ?_ ?_
    · simp [Prod.fst_sum]
    funext i
    rw [Prod.snd_add,Prod.snd_sum]
    change a.2 i=(a.1 • (0 : Pt (5+r))+
      ∑ j,a.2 j • (Pi.single j 1 : Pt (5+r))) i
    rw [smul_zero,zero_add,Finset.sum_apply i univ
      (fun j => a.2 j • (Pi.single j 1 : Pt (5+r))),Fintype.sum_eq_single i]
    · simp
    intro j e
    simp [Pi.single_eq_of_ne (Ne.symm e)]
  calc
    cost (coords p) a = p (pack r (a.1 • ((1,0) : Eqn (5+r))+
        ∑ j : Fin (5+r),a.2 j • ((0,Pi.single j 1) : Eqn (5+r)))) := by
          simp only [map_add,map_smul,map_sum,pack_origin,q,smul_eq_mul,mul_one]
          rfl
    _ = _ := by rw [← u]

end
end EpsNets3D.Transversals.NoSimplex
