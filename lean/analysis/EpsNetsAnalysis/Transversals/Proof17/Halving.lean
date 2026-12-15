module

public import EpsNetsAnalysis.Transversals.Proof17.Volume

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [Field K] {V : Multiset A → K}

def rootPart (V : Multiset A → K) (M : Multiset A) : K :=
  if e : ∃ T, M = T+T then V e.choose else 0

theorem double_inj {S T : Multiset A} (h : S+S = T+T) : S = T := by
  apply Multiset.ext.mpr
  intro a
  have q := Multiset.ext.mp h a
  rw [Multiset.count_add,Multiset.count_add] at q;omega

theorem root_double (V : Multiset A → K) (M : Multiset A) :
    rootPart V (M+M) = V M := by
  have p : ∃ T, M+M = T+T := ⟨M,rfl⟩
  rw [rootPart,dite_eq_left p,double_inj p.choose_spec.symm]

theorem root_eq {M : Multiset A} (h : rootPart V M ≠ 0) :
    ∃ T, M = T+T ∧ V T ≠ 0 := by
  unfold rootPart at h
  split at h
  next t => exact ⟨_,t.choose_spec,h⟩
  exact (h rfl).elim

theorem root_odd (V : Multiset A → K) {M : Multiset A} (h : ¬∃ T, M = T+T)
    (a : A) : rootPart V (M+{a}+{a}) = 0 := by
  by_contra t
  obtain ⟨D,e,_⟩ := root_eq t
  have m : a ∈ D := by
    have l : a ∈ D+D := by rw [← e];simp
    simpa using l
  obtain ⟨U,q⟩ := Multiset.exists_cons_of_mem m
  rw [q,← Multiset.singleton_add] at e
  exact h ⟨U,add_right_cancel (add_right_cancel (show M+{a}+{a} = U+U+{a}+{a} from
    e.trans (by ac_rfl)))⟩

def counts {I : Type} [Fintype I] (f : I → A) := univ.val.map f

theorem count_size {I : Type} [Fintype I] (f : I → A) :
    (counts f).card = Fintype.card I := by simp [counts]

theorem list_counts (M : Multiset A) (n : M.card = d) : ∃ f : Fin d → A, counts f = M := by
  have l : M.toList.length = d := by simpa using n
  rw [← l]
  have k (L : List A) : counts L.get = (L : Multiset A) := by
    rw [counts,Fin.univ_val_map,List.ofFn_get]
  exact ⟨M.toList.get,(k _).trans (Multiset.coe_toList _)⟩

theorem split_counts (M : Multiset A) (n : d+1 ≤ M.card) :
    ∃ (a : A) (D : Multiset A) (f : Fin d → A), M = {a}+D+counts f := by
  obtain ⟨a,l⟩ := Multiset.exists_mem_of_ne_zero (show M ≠ 0 by
    intro t;rw [t,Multiset.card_zero] at n;omega)
  obtain ⟨T,rfl⟩ := Multiset.exists_cons_of_mem l
  rw [Multiset.card_cons] at n
  obtain ⟨f,r⟩ := list_counts ((T.toList.take d) : Multiset A) (d:=d)
    (by simp;omega)
  refine ⟨a,T.toList.drop d,f,?_⟩
  rw [r,add_assoc,Multiset.singleton_add,add_comm,Multiset.coe_add,List.take_append_drop,
    Multiset.coe_toList]

end
end EpsNets3D.Transversals.Records.Stair
