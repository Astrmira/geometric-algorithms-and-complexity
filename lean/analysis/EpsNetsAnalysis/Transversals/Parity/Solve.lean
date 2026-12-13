module

public import EpsNetsAnalysis.Transversals.Parity.Private

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}

abbrev Bit := ZMod 2

def parity (H : Hyper I E) (x : I → Bit) (e : E) := ∑ i ∈ H.row e, x i

def code (H : Hyper I E) (b : E → Bit) (x : I → Bit) (e : E) :=
  parity H x e + b e

theorem code_agree {x y : I → Bit} {e : E} (b : E → Bit)
    (h : ∀ i ∈ H.row e, x i = y i) : code H b x e = code H b y e :=
  congrArg (· + b e) (sum_congr rfl h)

theorem lonely {i : I} (h : degree H F i = 1) :
    ∃ e ∈ F, i ∈ H.row e ∧ ∀ j ∈ F.erase e, i ∉ H.row j := by
  obtain ⟨e,u⟩ := card_eq_one.mp h
  have a : e ∈ F.filter (fun j => i ∈ H.row j) := by rw [u];exact mem_singleton_self _
  obtain ⟨eF,ei⟩ := mem_filter.mp a
  refine ⟨e,eF,ei,?_⟩
  intro j hj ij
  have t : j ∈ F.filter (fun j => i ∈ H.row j) := mem_filter.mpr ⟨(mem_erase.mp hj).2,ij⟩
  rw [u] at t
  exact (mem_erase.mp hj).1 (mem_singleton.mp t)

/-- 逐行剥离的精确消元，保护集合中的一个任意坐标可预先指定。 -/
theorem Solvable.extend (h : Solvable H J G) (b u : E → Bit) (x : I → Bit)
    (U : Finset I) (hu : U.card ≤ 1) :
    ∃ y : I → Bit, (∀ e ∈ G, code H b y e = u e) ∧
      ∀ i, i ∉ vertices H G ∨ i ∈ J ∨ i ∈ U → y i = x i := by
  induction G using Finset.strongInductionOn with
  | _ G ih =>
    by_cases ne : G.Nonempty
    · obtain ⟨i,v,ni,one⟩ := h _ (Subset.refl G) ne U hu
      obtain ⟨vi,nj⟩ := mem_sdiff.mp v
      obtain ⟨e,eg,ie,other⟩ := lonely one
      have sub : G.erase e ⊆ G := erase_subset _ _
      obtain ⟨y,ok,same⟩ := ih _ (erase_ssubset eg) (fun C s => h C (s.trans sub))
      let w := u e - b e - ∑ j ∈ (H.row e).erase i, y j
      let z := Function.update y i w
      have eq (j) (n : j ≠ i) : z j = y j := Function.update_of_ne n _ _
      refine ⟨z,?_,?_⟩
      · intro j hj
        by_cases t : j = e
        · subst j
          unfold code parity
          rw [← add_sum_erase _ _ ie]
          have sum : (∑ j ∈ (H.row e).erase i, z j) = ∑ j ∈ (H.row e).erase i, y j :=
            sum_congr rfl fun j a => eq j (mem_erase.mp a).1
          rw [sum,show z i = w from Function.update_self ..]
          unfold w
          ring
        have a := mem_erase.mpr ⟨t,hj⟩
        exact (code_agree b (fun k hk => eq k (fun e => other j a (e ▸ hk)))).trans (ok j a)
      · intro j hj
        have n : j ≠ i := by
          rintro rfl
          exact hj.elim (· vi) (fun a => a.elim nj ni)
        rw [eq j n]
        apply same
        refine hj.imp_left ?_
        intro p r
        obtain ⟨e,he,t⟩ := mem_biUnion.mp r
        exact p (sub_row H (sub he) t)
    · rw [not_nonempty_iff_eq_empty.mp ne]
      exact ⟨x,by simp,fun _ _ => rfl⟩

end
end EpsNets3D.Transversals.Parity
