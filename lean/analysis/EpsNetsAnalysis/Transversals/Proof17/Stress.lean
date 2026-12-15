module

public import EpsNetsAnalysis.Transversals.Proof17.Gallery

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [DecidableEq A] [Fintype A] [Fintype B] [Field K]
  {G : Gallery A B d} {θ : Fin d → A → K} {V W : Multiset A → K}

def FitsTile (G : Gallery A B d) (M : Multiset A) := ∃ i, M.toFinset ⊆ G.tile i

/-- 参数矩阵在每块上的列独立性。 -/
def FreeCols (θ : Fin d → A → K) :=
  ∀ S : Finset A, S.card = d → ∀ u : A → K,
    (∀ x ∉ S, u x = 0) → (∀ i, ∑ x, θ i x * u x = 0) → ∀ x, u x = 0

structure Stress (G : Gallery A B d) (θ : Fin d → A → K) (k : ℕ)
    (V : Multiset A → K) : Prop where
  face : ∀ M : Multiset A, M.card = k → V M ≠ 0 → FitsTile G M
  balance : ∀ M : Multiset A, M.card + 1 = k → ∀ i, ∑ x, θ i x * V (M + {x}) = 0

omit [Fintype A] [Fintype B] in
theorem strip {L : Finset A} {M : Multiset A} (h : L ⊆ M.toFinset) (e : L.val ≠ M) :
    ∃ R : Multiset A, ∃ a, M = R + {a} ∧ L ⊆ R.toFinset := by
  have l : L.val ≤ M := (Multiset.le_iff_subset L.nodup).mpr
    (fun _ m => Multiset.mem_toFinset.mp (h (by simpa only [mem_val] using m)))
  obtain ⟨T,rfl⟩ := Multiset.le_iff_exists_add.mp l
  have t : T ≠ 0 := by intro r;apply e;rw [r,add_zero]
  obtain ⟨a,m⟩ := Multiset.exists_mem_of_ne_zero t
  refine ⟨L.val + T.erase a,a,?_,?_⟩
  · rw [add_assoc,add_comm (T.erase a),Multiset.singleton_add,Multiset.cons_erase m]
  rw [Multiset.toFinset_add,val_toFinset];exact subset_union_left

/-- 在每块下界单项式上取值，就能唯一确定对应阶的平衡函数。 -/
theorem detect (c : FreeCols θ) (h : Stress G θ k V)
    (z : ∀ i, (G.lower i).card = k → V (G.lower i).val = 0) :
    ∀ M : Multiset A, M.card = k → V M = 0 := by
  let bad := fun i => ∃ M : Multiset A, M.card = k ∧ V M ≠ 0 ∧
    G.lower i ⊆ M.toFinset ∧ M.toFinset ⊆ G.tile i
  have rep (M : Multiset A) (n : M.card = k) (u : V M ≠ 0) :
      ∃ i, bad i ∧ M.toFinset ⊆ G.tile i := by
    obtain ⟨i,l,b⟩ := G.first (h.face M n u)
    exact ⟨i,⟨M,n,u,l,b⟩,b⟩
  intro M n
  by_contra l
  obtain ⟨j,w,_⟩ := rep M n l
  obtain ⟨i,b,r⟩ := exists_max_image (univ.filter bad) G.height
    ⟨j,mem_filter.mpr ⟨mem_univ _,w⟩⟩
  obtain ⟨N,t,y,f,_⟩ := (mem_filter.mp b).2
  have ne : (G.lower i).val ≠ N := fun e => y (e ▸ z i (show (G.lower i).card = k from
    (congrArg Multiset.card e).trans t))
  obtain ⟨R,a,e,q⟩ := strip f ne
  have s : R.card+1 = k := by rw [e,Multiset.card_add,Multiset.card_singleton] at t;exact t
  have outside (x) (m : x ∉ G.tile i) : V (R+{x}) = 0 := by
    by_contra p
    obtain ⟨j,jb,ju⟩ := rep (R+{x}) (by simpa using s) p
    rw [Multiset.toFinset_add] at ju
    have l := G.up (q.trans (subset_union_left.trans ju))
    have eq := l.resolve_right (r j (mem_filter.mpr ⟨mem_univ _,jb⟩)).not_gt
    exact m (eq ▸ ju (by simp))
  rw [e] at y
  exact y (c _ (G.size i) (fun x => V (R+{x})) outside (h.balance R s) a)

end
end EpsNets3D.Transversals.Records.Stair
